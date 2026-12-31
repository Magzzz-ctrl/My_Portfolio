const crypto = require('crypto');
const express = require('express');
const mongoose = require('mongoose');
const ContactMessage = require('../models/ContactMessage');
const SiteStats = require('../models/SiteStats');
const { getDBStatus } = require('../config/db');
const { adminLoginRateLimiter, adminApiRateLimiter } = require('../middleware/security');

const router = express.Router();

const COOKIE_NAME = 'portfolio_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours
const VALID_STATUSES = new Set(['new', 'read', 'replied']);

function getConfiguredPassword() {
  const value = process.env.ADMIN_PASSWORD;
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : '';
}

function getSigningSecret() {
  const explicit = process.env.ADMIN_SESSION_SECRET;
  if (typeof explicit === 'string' && explicit.trim().length >= 16) {
    return explicit.trim();
  }
  const password = getConfiguredPassword();
  if (!password) return '';
  // Derive deterministic signing key from ADMIN_PASSWORD so serverless restarts keep sessions valid
  return crypto.createHash('sha256').update(`portfolio-admin-session:${password}`).digest('hex');
}

function isAdminConfigured() {
  return Boolean(getConfiguredPassword());
}

function safeCompareStrings(input, expected) {
  const inputHash = crypto.createHash('sha256').update(String(input)).digest();
  const expectedHash = crypto.createHash('sha256').update(String(expected)).digest();
  return crypto.timingSafeEqual(inputHash, expectedHash);
}

function signSessionToken(secret) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = Buffer.from(JSON.stringify({ role: 'admin', exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token, secret) {
  if (!token || !secret || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;

  const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return false;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (parsed?.role !== 'admin') return false;
    if (typeof parsed?.exp !== 'number' || parsed.exp < Math.floor(Date.now() / 1000)) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function parseCookies(headerValue) {
  const cookies = {};
  if (typeof headerValue !== 'string' || !headerValue) return cookies;
  headerValue.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx === -1) return;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try {
        cookies[key] = decodeURIComponent(val);
      } catch {
        cookies[key] = '';
      }
    }
  });
  return cookies;
}

function isRequestAuthenticated(req) {
  const secret = getSigningSecret();
  if (!secret) return false;
  const cookies = parseCookies(req.headers.cookie);
  return verifySessionToken(cookies[COOKIE_NAME], secret);
}

function setSessionCookie(req, res, token) {
  const proto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim();
  const isSecure = process.env.NODE_ENV === 'production' || proto === 'https';
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'SameSite=Strict',
    'Path=/',
    `Max-Age=${SESSION_TTL_SECONDS}`,
  ];
  if (isSecure) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

function clearSessionCookie(req, res) {
  const proto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim();
  const isSecure = process.env.NODE_ENV === 'production' || proto === 'https';
  const parts = [
    `${COOKIE_NAME}=`,
    'HttpOnly',
    'SameSite=Strict',
    'Path=/',
    'Max-Age=0',
  ];
  if (isSecure) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

function requireAdminAuth(req, res, next) {
  if (!isAdminConfigured()) {
    return res.status(503).json({
      error: 'Admin portal is not configured. Set ADMIN_PASSWORD in server environment variables.',
    });
  }
  if (!isRequestAuthenticated(req)) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  return next();
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// GET /api/admin/session - Check admin login state without exposing secrets
router.get('/session', adminApiRateLimiter, (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const configured = isAdminConfigured();
  return res.json({
    configured,
    authenticated: configured ? isRequestAuthenticated(req) : false,
  });
});

// POST /api/admin/login - Authenticate with server-side ADMIN_PASSWORD
router.post('/login', adminLoginRateLimiter, (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const configuredPassword = getConfiguredPassword();
  if (!configuredPassword) {
    return res.status(503).json({
      error: 'Admin portal is not configured. Set ADMIN_PASSWORD in server/.env or Vercel env vars.',
    });
  }

  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!password || !safeCompareStrings(password, configuredPassword)) {
    return res.status(401).json({ error: 'Incorrect password.' });
  }

  const token = signSessionToken(getSigningSecret());
  setSessionCookie(req, res, token);
  return res.json({ ok: true, authenticated: true });
});

// POST /api/admin/logout - Clear session cookie
router.post('/logout', adminApiRateLimiter, (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  clearSessionCookie(req, res);
  return res.json({ ok: true });
});

// GET /api/admin/messages - List, filter, and summarize contact inquiries (protected)
router.get('/messages', adminApiRateLimiter, requireAdminAuth, async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!getDBStatus()) {
    return res.status(503).json({
      error: 'Database is currently unavailable. Check MONGO_URI configuration.',
    });
  }

  try {
    const rawStatus = typeof req.query.status === 'string' ? req.query.status.toLowerCase() : 'all';
    const rawQuery = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 80) : '';

    const filter = {};
    if (rawStatus === 'new') {
      filter.$or = [{ status: 'new' }, { status: { $exists: false } }];
    } else if (VALID_STATUSES.has(rawStatus)) {
      filter.status = rawStatus;
    }

    if (rawQuery) {
      const pattern = new RegExp(escapeRegex(rawQuery), 'i');
      const searchCond = {
        $or: [
          { name: pattern },
          { email: pattern },
          { subject: pattern },
          { message: pattern },
        ],
      };
      if (filter.$or) {
        filter.$and = [{ $or: filter.$or }, searchCond];
        delete filter.$or;
      } else {
        filter.$or = searchCond.$or;
      }
    }

    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const [messages, allDocs, siteStats] = await Promise.all([
      ContactMessage.find(filter)
        .sort({ createdAt: -1 })
        .limit(200)
        .select('name email subject message status createdAt updatedAt')
        .lean(),
      ContactMessage.find({})
        .select('status createdAt')
        .lean(),
      SiteStats.findOne({ key: 'portfolio' }).select('totalVisits -_id').lean(),
    ]);

    let newCount = 0;
    let readCount = 0;
    let repliedCount = 0;
    let last7Days = 0;

    for (const doc of allDocs) {
      const status = doc.status || 'new';
      if (status === 'read') readCount += 1;
      else if (status === 'replied') repliedCount += 1;
      else newCount += 1;
      if (doc.createdAt && new Date(doc.createdAt) >= sevenDaysAgo) {
        last7Days += 1;
      }
    }

    const normalized = messages.map((msg) => ({
      id: String(msg._id),
      name: msg.name,
      email: msg.email,
      subject: msg.subject,
      message: msg.message,
      status: VALID_STATUSES.has(msg.status) ? msg.status : 'new',
      createdAt: msg.createdAt,
    }));

    return res.json({
      messages: normalized,
      stats: {
        total: allDocs.length,
        newCount,
        readCount,
        repliedCount,
        last7Days,
        totalVisits: typeof siteStats?.totalVisits === 'number' ? siteStats.totalVisits : 0,
      },
    });
  } catch (err) {
    console.error('[Admin Messages GET Error]:', err.message);
    return res.status(500).json({ error: 'Failed to load messages.' });
  }
});

// PATCH /api/admin/messages/:id - Update message status (new / read / replied)
router.patch('/messages/:id', adminApiRateLimiter, requireAdminAuth, async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const { id } = req.params;
  const nextStatus = typeof req.body?.status === 'string' ? req.body.status.toLowerCase() : '';

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid message ID.' });
  }
  if (!VALID_STATUSES.has(nextStatus)) {
    return res.status(400).json({ error: 'Invalid status. Use new, read, or replied.' });
  }
  if (!getDBStatus()) {
    return res.status(503).json({ error: 'Database is currently unavailable.' });
  }

  try {
    const updated = await ContactMessage.findByIdAndUpdate(
      id,
      { status: nextStatus },
      { new: true, runValidators: true }
    )
      .select('name email subject message status createdAt')
      .lean();

    if (!updated) {
      return res.status(404).json({ error: 'Message not found.' });
    }

    return res.json({
      message: {
        id: String(updated._id),
        name: updated.name,
        email: updated.email,
        subject: updated.subject,
        message: updated.message,
        status: updated.status,
        createdAt: updated.createdAt,
      },
    });
  } catch (err) {
    console.error('[Admin Messages PATCH Error]:', err.message);
    return res.status(500).json({ error: 'Failed to update message status.' });
  }
});

// DELETE /api/admin/messages/:id - Delete a message
router.delete('/messages/:id', adminApiRateLimiter, requireAdminAuth, async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid message ID.' });
  }
  if (!getDBStatus()) {
    return res.status(503).json({ error: 'Database is currently unavailable.' });
  }

  try {
    const deleted = await ContactMessage.findByIdAndDelete(id).lean();
    if (!deleted) {
      return res.status(404).json({ error: 'Message not found.' });
    }
    return res.json({ ok: true, id });
  } catch (err) {
    console.error('[Admin Messages DELETE Error]:', err.message);
    return res.status(500).json({ error: 'Failed to delete message.' });
  }
});

module.exports = router;
