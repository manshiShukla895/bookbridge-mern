const express = require("express");
const {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  getMyBooks
} = require("../controllers/bookController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/mine/listings", protect, getMyBooks);

router.route("/").get(getBooks).post(protect, createBook);
router.route("/:id").get(getBookById).put(protect, updateBook).delete(protect, deleteBook);

module.exports = router;
