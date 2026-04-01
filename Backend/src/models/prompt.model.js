const mongoose = require("mongoose");

const promptSchema = new mongoose.Schema({
  /* curretly refrencing user until using clerk User ID */
  user: {
    type: String,
    ref: "user",
    required: true,
  },
  prompt: {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  tags: { type: [String], required: false },
  visibility: {
    type: String,
    required: true,
    default: "public",
    enum: ["public", "private"],
  },
  timestamps: {
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  }
});

const promptModel = mongoose.model("prompt", promptSchema);

module.exports = promptModel;