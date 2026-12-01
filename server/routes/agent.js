const express = require('express');
const { agentRateLimiter } = require('../middleware/security');
const { askSmiley, MAX_INPUT_CHARS } = require('../services/smileyAgent');

const router = express.Router();

// POST /api/agent/chat - Read-only Smiley portfolio assistant (max 10 req / 15 min per IP)
router.post('/chat', agentRateLimiter, async (req, res) => {
  try {
    const rawMessage = req.body?.message;
    const history = req.body?.history;

    if (typeof rawMessage !== 'string' || rawMessage.trim().length === 0) {
      return res.status(400).json({ error: 'Please provide a message for Smiley.' });
    }

    const result = await askSmiley({
      message: rawMessage.slice(0, MAX_INPUT_CHARS),
      history,
    });

    return res.json({
      agent: result.agent,
      reply: result.reply,
    });
  } catch (err) {
    if (err.statusCode === 400) {
      return res.status(400).json({ error: err.message });
    }
    if (err.statusCode === 503) {
      return res.status(503).json({ error: err.message });
    }
    console.error('[Smiley Route] Error:', err.message);
    return res.status(502).json({
      error: 'Smiley had trouble reaching the AI service. Please try again in a moment.',
    });
  }
});

module.exports = router;
