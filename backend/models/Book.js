const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    condition: {
      type: String,
      required: true,
      enum: ["Like New", "Good", "Fair", "Worn"]
    },
    description: { type: String, required: true, trim: true, maxlength: 1200 },
    image: { type: String, default: "" },
    course: { type: String, trim: true, default: "" },
    university: { type: String, trim: true, default: "" },
    location: { type: String, trim: true, default: "" },
    status: {
      type: String,
      enum: ["available", "sold"],
      default: "available"
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

bookSchema.index({
  title: "text",
  author: "text",
  description: "text",
  course: "text",
  university: "text"
});

module.exports = mongoose.model("Book", bookSchema);
