const express = require("express");
const { createOrUpdateReview, getReviewsBySeller } = require("../controllers/reviewController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createOrUpdateReview);
router.get("/:sellerId", getReviewsBySeller);

module.exports = router;
