const asyncHandler = require("express-async-handler");
const Book = require("../models/Book");
const Review = require("../models/Review");
const User = require("../models/User");

const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  const [ratingStats, books, totalListings] = await Promise.all([
    Review.aggregate([
      { $match: { seller: user._id } },
      {
        $group: {
          _id: "$seller",
          avgRating: { $avg: "$rating" },
          reviewCount: { $sum: 1 }
        }
      }
    ]),
    Book.find({ seller: user._id }).sort({ createdAt: -1 }).limit(6),
    Book.countDocuments({ seller: user._id })
  ]);

  const stats = ratingStats[0] || { avgRating: 0, reviewCount: 0 };

  res.json({
    user,
    stats: {
      avgRating: Number((stats.avgRating || 0).toFixed(1)),
      reviewCount: stats.reviewCount || 0,
      totalListings
    },
    books
  });
});

module.exports = { getUserById };
