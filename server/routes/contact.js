const express = require('express');
const ContactMessage = require('../models/ContactMessage');
const { contactRateLimiter } = require('../middleware/security');
const { getDBStatus } = require('../config/db');

const router = express.Router();

function sanitizeText(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLen);
}

// POST /api/contact - Create a visitor contact inquiry (write-only for visitors, no public GET)
router.post('/', contactRateLimiter, async (req, res) => {
  try {
    // Honeypot bot trap: real visitors leave this hidden field empty
    const honeypot = typeof req.body?.companyWebsite === 'string' ? req.body.companyWebsite.trim() : '';
    if (honeypot.length > 0) {
      return res.status(200).json({
        ok: true,
        message: 'Thank you! Your message has been sent to Nagesha H.',
      });
    }

    const name = sanitizeText(req.body?.name, 80);
    const email = sanitizeText(req.body?.email, 120).toLowerCase();
    const subject = sanitizeText(req.body?.subject, 120);
    const message = sanitizeText(req.body?.message, 1000);

    if (name.length < 2) {
      return res.status(400).json({ error: 'Name must be at least 2 characters.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (subject.length < 2) {
      return res.status(400).json({ error: 'Subject must be at least 2 characters.' });
    }
    if (message.length < 10) {
      return res.status(400).json({ error: 'Message must be at least 10 characters.' });
    }

    if (!getDBStatus()) {
      return res.status(503).json({
        error: 'Database is currently unavailable. Please reach out via email at nageshnagesh43790@gmail.com.',
      });
    }

    await ContactMessage.create({ name, email, subject, message });

    return res.status(201).json({
      ok: true,
      message: 'Thank you! Your message has been sent to Nagesha H.',
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: 'Invalid input fields provided.' });
    }
    console.error('[Contact Route] Failed to save contact message:', err.message);
    return res.status(500).json({ error: 'Unable to send message right now. Please try again later.' });
  }
});

module.exports = router;
