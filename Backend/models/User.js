// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['student', 'faculty'],
    required: true
  },
  name: String,
  email: {
    type: String,
    unique: true,
    required: true
  },
  password: String,
  profilePicture: String,

  // Student specific
  bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Opportunity' }],
  uploadedDocuments: [{
    fileUrl: String,
    fileName: String,
    uploadedAt: { type: Date, default: Date.now }
  }],

  // Faculty specific
  department: String,
  position: String,

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', userSchema);
