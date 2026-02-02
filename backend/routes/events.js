const express = require('express');
const router = express.Router();
const EventType = require('../models/EventType');

// Search events endpoint
router.get('/search', async (req, res) => {
  try {
    const { q, budget, city, area } = req.query;
    
    // Build search query - default to Indore
    let query = { city: 'Indore' };
    
    // Filter by area if specified
    if (area && area !== 'all') {
      query.area = area;
    }
    
    // Text search for event name, keywords, description, or area
    if (q) {
      query.$or = [
        { eventName: { $regex: q, $options: 'i' } },
        { keywords: { $in: [new RegExp(q, 'i')] } },
        { description: { $regex: q, $options: 'i' } },
        { area: { $regex: q, $options: 'i' } }
      ];
    }
    
    // Filter by city (only Indore for now)
    if (city && city !== 'all' && city !== 'Indore') {
      // Return empty for non-Indore cities
      return res.json({
        success: true,
        count: 0,
        data: []
      });
    }
    
    // Filter by budget range
    if (budget && budget !== 'all') {
      const budgetRanges = {
        '50k-1l': { min: 50000, max: 100000 },
        '1l-3l': { min: 100000, max: 300000 },
        '3l-5l': { min: 300000, max: 500000 },
        '5l+': { min: 500000, max: Infinity }
      };
      
      const range = budgetRanges[budget];
      if (range) {
        query.startingPrice = { $gte: range.min, $lte: range.max };
      }
    }
    
    // Execute search
    const events = await EventType.find(query).sort({ area: 1, startingPrice: 1 });
    
    res.json({
      success: true,
      count: events.length,
      data: events
    });
    
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during search'
    });
  }
});

// Get suggestions for autocomplete
router.get('/suggestions', async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q || q.length < 2) {
      return res.json({
        success: true,
        data: []
      });
    }
    
    // Get unique event names, keywords, categories, and areas that match the query (Indore only)
    const events = await EventType.find({
      city: 'Indore',
      $or: [
        { eventName: { $regex: q, $options: 'i' } },
        { keywords: { $in: [new RegExp(q, 'i')] } },
        { category: { $regex: q, $options: 'i' } },
        { area: { $regex: q, $options: 'i' } }
      ]
    }).limit(10);
    
    // Extract unique suggestions
    const suggestions = new Set();
    
    events.forEach(event => {
      // Add event name if it matches
      if (event.eventName.toLowerCase().includes(q.toLowerCase())) {
        suggestions.add(event.eventName);
      }
      
      // Add matching keywords
      event.keywords.forEach(keyword => {
        if (keyword.toLowerCase().includes(q.toLowerCase())) {
          suggestions.add(keyword);
        }
      });
      
      // Add category if it matches
      if (event.category.toLowerCase().includes(q.toLowerCase())) {
        suggestions.add(event.category);
      }
      
      // Add area if it matches
      if (event.area.toLowerCase().includes(q.toLowerCase())) {
        suggestions.add(event.area);
      }
    });
    
    // Convert to array and limit to 8 suggestions
    const suggestionArray = Array.from(suggestions).slice(0, 8);
    
    res.json({
      success: true,
      data: suggestionArray
    });
    
  } catch (error) {
    console.error('Suggestions error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching suggestions'
    });
  }
});

// Get all events (for testing)
router.get('/', async (req, res) => {
  try {
    const events = await EventType.find().sort({ eventName: 1 });
    res.json({
      success: true,
      count: events.length,
      data: events
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;
