const mongoose = require('mongoose');

const LocationSchema = new mongoose.Schema({
  city: {
    type: String,
    required: true,
    default: 'Indore'
  },
  area: {
    type: String,
    required: true,
    trim: true
  },
  keywords: [{
    type: String,
    trim: true
  }]
}, {
  timestamps: true
});

// Text index for efficient search on area and keywords
LocationSchema.index({ area: 'text', keywords: 'text' });

// Compound index for city-specific searches
LocationSchema.index({ city: 1, area: 1 });

module.exports = mongoose.model('Location', LocationSchema);
