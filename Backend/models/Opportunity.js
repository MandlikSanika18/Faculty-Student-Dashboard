// models/Opportunity.js
const mongoose = require('mongoose');

const opportunitySchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['internship', 'placement'],
    required: true
  },
  title: String,
  description: String,
  skillsRequired: [String],
  category: {
    type: String,
    enum: ['Full-Time', 'Part-Time', 'Remote'],
    default: 'Full-Time'
  },
  status: {
    type: String,
    enum: ['Open', 'Filled'],
    default: 'Open'
  },
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  applicants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Application' }],
  deadline: { type: Date, required: true },
  createdAt: { type: Date, default: Date.now }

});

module.exports = mongoose.model('Opportunity', opportunitySchema);
