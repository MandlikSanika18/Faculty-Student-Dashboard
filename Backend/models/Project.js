// models/Project.js
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  technologies: { type: [String], default: [] },
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

  // ✅ Array of strings (Cloudinary URLs)
  resources: {
    type: [String],
    default: [],
  },

  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Project", projectSchema);
