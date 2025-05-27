// backend/models/StrayReport.js
const mongoose = require('mongoose');

const StrayReportSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  animalType: {
    type: String,
    enum: ['dog', 'cat', 'rabbit', 'other'],
    required: true
  },
  breed: String,
  location: {
    type: String,
    required: true
  },
  description: String,
  images: [String], // Array of image URLs
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  adminNotes: String,
  timestamp: {
    type: Date,
    default: Date.now
  },
  lastUpdated: Date
}, { timestamps: true });

module.exports = mongoose.model('StrayReport', StrayReportSchema);