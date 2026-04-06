const asyncHandler = require("express-async-handler");

const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error("Please upload an image");
  }

  res.status(201).json({
    imageUrl: `/uploads/${req.file.filename}`
  });
});

module.exports = { uploadImage };
