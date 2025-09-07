// models/Application.js
const mongoose = require('mongoose');


const applicationSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  opportunity: { type: mongoose.Schema.Types.ObjectId, ref: 'Opportunity' },
  resumeUrl: String,
  status: {
    type: String,
    enum: ['Applied', 'Under Review', 'Selected', 'Rejected'],
    default: 'Applied'
  },
  feedback: String,
  submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', applicationSchema);
