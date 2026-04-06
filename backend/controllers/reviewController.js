const asyncHandler = require("express-async-handler");
const Review = require("../models/Review");
const User = require("../models/User");

const getSellerStats = async (sellerId) => {
  const stats = await Review.aggregate([
    { $match: { seller: sellerId } },
    {
      $group: {
        _id: "$seller",
        avgRating: { $avg: "$rating" },
        reviewCount: { $sum: 1 }
      }
    }
  ]);

  return {
    avgRating: Number(((stats[0] && stats[0].avgRating) || 0).toFixed(1)),
    reviewCount: (stats[0] && stats[0].reviewCount) || 0
  };
};

const createOrUpdateReview = asyncHandler(async (req, res) => {
  const { seller, rating, comment } = req.body;

  if (!seller || !rating) {
    res.status(400);
    throw new Error("Seller and rating are required");
  }

  if (seller === req.user._id.toString()) {
    res.status(400);
    throw new Error("You cannot review yourself");
  }

  const sellerExists = await User.findById(seller);

  if (!sellerExists) {
    res.status(404);
    throw new Error("Seller not found");
  }

  let review = await Review.findOne({
    seller,
    reviewer: req.user._id
  });

  if (review) {
    review.rating = Number(rating);
    review.comment = comment?.trim() || "";
    await review.save();
  } else {
    review = await Review.create({
      seller,
      reviewer: req.user._id,
      rating: Number(rating),
      comment: comment?.trim() || ""
    });
  }

  const populatedReview = await Review.findById(review._id).populate("reviewer", "name");
  const stats = await getSellerStats(sellerExists._id);

  res.status(201).json({
    message: "Review saved successfully",
    review: populatedReview,
    stats
  });
});

const getReviewsBySeller = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ seller: req.params.sellerId })
    .populate("reviewer", "name")
    .sort({ createdAt: -1 });

  const stats = await getSellerStats(reviews[0]?.seller || req.params.sellerId);

  res.json({ reviews, stats });
});

module.exports = { createOrUpdateReview, getReviewsBySeller };
