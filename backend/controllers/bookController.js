const asyncHandler = require("express-async-handler");
const Book = require("../models/Book");
const Review = require("../models/Review");

const getSellerStatsMap = async (sellerIds) => {
  if (!sellerIds.length) {
    return new Map();
  }

  const stats = await Review.aggregate([
    { $match: { seller: { $in: sellerIds } } },
    {
      $group: {
        _id: "$seller",
        avgRating: { $avg: "$rating" },
        reviewCount: { $sum: 1 }
      }
    }
  ]);

  return new Map(
    stats.map((entry) => [
      entry._id.toString(),
      {
        avgRating: Number(entry.avgRating.toFixed(1)),
        reviewCount: entry.reviewCount
      }
    ])
  );
};

const decorateBook = (book, sellerStatsMap) => {
  const bookObject = book.toObject();
  const sellerId = bookObject.seller?._id?.toString?.() || bookObject.seller?.toString?.();

  return {
    ...bookObject,
    sellerStats: sellerId
      ? sellerStatsMap.get(sellerId) || { avgRating: 0, reviewCount: 0 }
      : { avgRating: 0, reviewCount: 0 }
  };
};

const buildQuery = (params, userId) => {
  const query = {};

  if (params.seller) {
    query.seller = params.seller === "me" ? userId : params.seller;
  } else {
    query.status = "available";
  }

  if (params.condition) {
    query.condition = params.condition;
  }

  if (params.minPrice || params.maxPrice) {
    query.price = {};
    if (params.minPrice) {
      query.price.$gte = Number(params.minPrice);
    }
    if (params.maxPrice) {
      query.price.$lte = Number(params.maxPrice);
    }
  }

  if (params.search) {
    const regex = new RegExp(params.search.trim(), "i");
    query.$or = [
      { title: regex },
      { author: regex },
      { description: regex },
      { course: regex },
      { university: regex }
    ];
  }

  return query;
};

const getSortOption = (sort) => {
  switch (sort) {
    case "priceAsc":
      return { price: 1 };
    case "priceDesc":
      return { price: -1 };
    case "oldest":
      return { createdAt: 1 };
    default:
      return { createdAt: -1 };
  }
};

const getBooks = asyncHandler(async (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(req.query.limit) || 8, 1), 24);
  const skip = (page - 1) * limit;
  const query = buildQuery(req.query, req.user?._id);

  const [books, totalBooks] = await Promise.all([
    Book.find(query)
      .populate("seller", "name email phone")
      .sort(getSortOption(req.query.sort))
      .skip(skip)
      .limit(limit),
    Book.countDocuments(query)
  ]);

  const sellerIds = [...new Set(books.map((book) => book.seller?._id).filter(Boolean))];
  const sellerStatsMap = await getSellerStatsMap(sellerIds);

  res.json({
    books: books.map((book) => decorateBook(book, sellerStatsMap)),
    page,
    pages: Math.ceil(totalBooks / limit) || 1,
    totalBooks,
    hasNextPage: page * limit < totalBooks
  });
});

const getBookById = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id).populate("seller", "name email phone createdAt");

  if (!book) {
    res.status(404);
    throw new Error("Book not found");
  }

  const sellerStatsMap = await getSellerStatsMap([book.seller._id]);
  res.json(decorateBook(book, sellerStatsMap));
});

const createBook = asyncHandler(async (req, res) => {
  const { title, author, price, condition, description, image, course, university, location, status } = req.body;

  if (!title || !author || !price || !condition || !description) {
    res.status(400);
    throw new Error("Title, author, price, condition, and description are required");
  }

  const book = await Book.create({
    title: title.trim(),
    author: author.trim(),
    price: Number(price),
    condition,
    description: description.trim(),
    image: image || "",
    course: course?.trim() || "",
    university: university?.trim() || "",
    location: location?.trim() || "",
    status: status || "available",
    seller: req.user._id
  });

  const populatedBook = await Book.findById(book._id).populate("seller", "name email phone");
  res.status(201).json(populatedBook);
});

const updateBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) {
    res.status(404);
    throw new Error("Book not found");
  }

  if (book.seller.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to update this listing");
  }

  const fields = [
    "title",
    "author",
    "price",
    "condition",
    "description",
    "image",
    "course",
    "university",
    "location",
    "status"
  ];

  fields.forEach((field) => {
    if (req.body[field] !== undefined) {
      book[field] = field === "price" ? Number(req.body[field]) : req.body[field];
    }
  });

  const updatedBook = await book.save();
  const populatedBook = await Book.findById(updatedBook._id).populate("seller", "name email phone");
  res.json(populatedBook);
});

const deleteBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) {
    res.status(404);
    throw new Error("Book not found");
  }

  if (book.seller.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to delete this listing");
  }

  await book.deleteOne();
  res.json({ message: "Listing removed successfully" });
});

const getMyBooks = asyncHandler(async (req, res) => {
  const books = await Book.find({ seller: req.user._id })
    .populate("seller", "name email phone")
    .sort({ createdAt: -1 });

  const sellerStatsMap = await getSellerStatsMap([req.user._id]);
  res.json(books.map((book) => decorateBook(book, sellerStatsMap)));
});

module.exports = {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  getMyBooks
};
