const mongoose = require('mongoose');

const EventTypeSchema = new mongoose.Schema({
  eventName: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  image: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  startingPrice: {
    type: Number,
    required: true
  },
  keywords: [{
    type: String,
    trim: true
  }],
  city: {
    type: String,
    required: true
  },
  area: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

// Text index for search functionality
EventTypeSchema.index({ eventName: 'text', keywords: 'text', description: 'text', area: 'text' });

// Compound index for city and area specific searches
EventTypeSchema.index({ city: 1, area: 1 });

module.exports = mongoose.model('EventType', EventTypeSchema);
