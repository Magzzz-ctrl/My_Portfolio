const express = require('express');
const SiteStats = require('../models/SiteStats');
const { getDBStatus } = require('../config/db');
const { visitRateLimiter } = require('../middleware/security');

const router = express.Router();
const STATS_KEY = 'portfolio';

// GET /api/analytics/visits - Read-only total visitor count (no PII stored)
router.get('/visits', async (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!getDBStatus()) {
    return res.json({ totalVisits: null, source: 'unavailable' });
  }
  try {
    const doc = await SiteStats.findOne({ key: STATS_KEY }).select('totalVisits -_id').lean();
    return res.json({
      totalVisits: typeof doc?.totalVisits === 'number' ? doc.totalVisits : 0,
      source: 'mongodb',
    });
  } catch (err) {
    console.error('[Analytics GET Error]:', err.message);
    return res.json({ totalVisits: null, source: 'unavailable' });
  }
});

// POST /api/analytics/visit - Atomically increment total portfolio visit counter
router.post('/visit', visitRateLimiter, async (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!getDBStatus()) {
    return res.json({ totalVisits: null, source: 'unavailable' });
  }
  try {
    const updated = await SiteStats.findOneAndUpdate(
      { key: STATS_KEY },
      {
        $inc: { totalVisits: 1 },
        $set: { lastVisitedAt: new Date() },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    )
      .select('totalVisits -_id')
      .lean();

    return res.json({
      totalVisits: typeof updated?.totalVisits === 'number' ? updated.totalVisits : 0,
      source: 'mongodb',
    });
  } catch (err) {
    console.error('[Analytics POST Error]:', err.message);
    return res.status(500).json({ error: 'Unable to update visitor count.' });
  }
});

module.exports = router;
