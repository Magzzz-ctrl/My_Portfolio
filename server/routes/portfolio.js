const express = require('express');
const Portfolio = require('../models/Portfolio');
const portfolioSeedData = require('../data/portfolioSeedData');
const { getDBStatus } = require('../config/db');

const router = express.Router();

// GET /api/portfolio - Strictly read-only public portfolio content
router.get('/', async (_req, res) => {
  try {
    if (getDBStatus()) {
      const doc = await Portfolio.findOne({ slug: 'nagesha-h' }).select('-_id -__v -createdAt -updatedAt').lean();
      if (doc) {
        return res.json({ source: 'mongodb', data: doc });
      }
    }
    return res.json({ source: 'fallback', data: portfolioSeedData });
  } catch (err) {
    console.error('[Portfolio Route] Error fetching portfolio:', err.message);
    return res.json({ source: 'fallback', data: portfolioSeedData });
  }
});

module.exports = router;
