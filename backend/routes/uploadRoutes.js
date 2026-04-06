const express = require("express");
const multer = require("multer");
const path = require("path");
const { uploadImage } = require("../controllers/uploadController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, path.join(__dirname, "..", "uploads"));
  },
  filename(req, file, cb) {
    const extension = path.extname(file.originalname);
    const name = path.basename(file.originalname, extension).replace(/[^a-zA-Z0-9-_]/g, "-");
    cb(null, `${Date.now()}-${name}${extension}`);
  }
});

const fileFilter = (req, file, cb) => {
  const filetypes = /jpg|jpeg|png|webp/;
  const mimetype = filetypes.test(file.mimetype.split("/").pop());
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase().slice(1));

  if (mimetype && extname) {
    cb(null, true);
  } else {
    cb(new Error("Images only. Allowed formats: jpg, jpeg, png, webp"));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 }
});

router.post("/", protect, upload.single("image"), uploadImage);

module.exports = router;
