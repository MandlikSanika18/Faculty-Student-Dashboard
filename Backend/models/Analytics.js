// models/Analytics.js
const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  faculty: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  opportunity: { type: mongoose.Schema.Types.ObjectId, ref: 'Opportunity' },
  applicationCount: Number,
  skillTrends: [String], // e.g., ['React', 'Node', 'MongoDB']
  topStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  generatedAt: { type: Date, default: Date.now }
});
3
module.exports = mongoose.model('Analytics', analyticsSchema);
