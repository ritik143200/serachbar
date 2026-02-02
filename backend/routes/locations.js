const express = require('express');
const router = express.Router();
const Location = require('../models/Location');

// Get location suggestions for autocomplete
router.get('/suggest', async (req, res) => {
  try {
    const { q } = req.query;
    
    // Require minimum 2 characters for search
    if (!q || q.length < 2) {
      return res.json({
        success: true,
        data: []
      });
    }
    
    // Search only Indore locations
    const locations = await Location.find({
      city: 'Indore',
      $or: [
        { area: { $regex: q, $options: 'i' } },
        { keywords: { $in: [new RegExp(q, 'i')] } }
      ]
    })
    .select('area keywords')
    .limit(8)
    .lean();
    
    // Extract unique areas and highlight matches
    const suggestions = locations.map(location => {
      const area = location.area;
      const keywords = location.keywords || [];
      
      // Check if the query matches the area directly
      const areaMatch = area.toLowerCase().includes(q.toLowerCase());
      
      return {
        area: area,
        keywords: keywords,
        isDirectMatch: areaMatch
      };
    });
    
    // Sort by direct matches first, then by area name
    suggestions.sort((a, b) => {
      if (a.isDirectMatch && !b.isDirectMatch) return -1;
      if (!a.isDirectMatch && b.isDirectMatch) return 1;
      return a.area.localeCompare(b.area);
    });
    
    res.json({
      success: true,
      data: suggestions.slice(0, 6) // Return top 6 suggestions
    });
    
  } catch (error) {
    console.error('Location suggestions error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching location suggestions'
    });
  }
});

// Get all locations (for testing)
router.get('/', async (req, res) => {
  try {
    const locations = await Location.find({ city: 'Indore' }).sort({ area: 1 });
    res.json({
      success: true,
      count: locations.length,
      data: locations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;
