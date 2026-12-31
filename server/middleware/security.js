const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');

function normalizeOrigin(url) {
  return typeof url === 'string' ? url.trim().replace(/\/+$/, '') : '';
}

function getAllowedOrigins() {
  const configured = process.env.FRONTEND_URL
    ? process.env.FRONTEND_URL.split(',').map(normalizeOrigin).filter(Boolean)
    : [];

  const vercelOrigins = [
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '',
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '',
  ]
    .map(normalizeOrigin)
    .filter(Boolean);

  if (process.env.NODE_ENV !== 'production') {
    const devDefaults = ['http://localhost:5173', 'http://127.0.0.1:5173'];
    return [...new Set([...configured, ...vercelOrigins, ...devDefaults])];
  }

  const prodOrigins = [...new Set([...configured, ...vercelOrigins])];
  return prodOrigins.length > 0 ? prodOrigins : ['http://localhost:5173', 'http://127.0.0.1:5173'];
}

function buildCorsMiddleware() {
  const allowedOrigins = getAllowedOrigins();
  const isLocalDev = process.env.NODE_ENV !== 'production';
  const localhostPattern = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i;

  return cors((req, callback) => {
    const requestHost = req.headers['x-forwarded-host'] || req.headers.host;
    const requestProto = (req.headers['x-forwarded-proto'] || 'https').split(',')[0].trim();
    const sameOriginUrl = requestHost ? normalizeOrigin(`${requestProto}://${requestHost}`) : '';

    return callback(null, {
      origin(origin, originCallback) {
        // Allow same-origin / server-to-server requests without Origin header
        if (!origin) {
          return originCallback(null, true);
        }
        const normalized = normalizeOrigin(origin);
        if (
          normalized === sameOriginUrl ||
          allowedOrigins.includes(normalized) ||
          (isLocalDev && localhostPattern.test(normalized))
        ) {
          return originCallback(null, true);
        }
        return originCallback(new Error('CORS policy: Origin not allowed'));
      },
      methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type'],
      credentials: true,
      maxAge: 600,
    });
  });
}

const helmetMiddleware = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:', 'https:'],
      connectSrc: ["'self'"],
      objectSrc: ["'none'"],
      frameAncestors: ["'none'"],
    },
  },
  crossOriginEmbedderPolicy: false,
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
});

const sanitizeMiddleware = mongoSanitize({
  replaceWith: '_',
});

// General API rate limit
const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many requests from this IP. Please try again in a few minutes.',
  },
});

// Strict AI agent rate limit: max 10 messages per 15 minutes per IP (CLAUDE.md guardrail)
const agentRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error:
      'Rate limit reached for Smiley AI (max 10 messages per 15 minutes). Please wait a bit before asking again.',
  },
});

// Contact form rate limit: max 5 submissions per 15 minutes per IP
const contactRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many contact submissions from this IP. Please try again later.',
  },
});

// Strict admin login rate limit: max 8 attempts per 15 minutes per IP
const adminLoginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many login attempts. Please wait 15 minutes and try again.',
  },
});

// Admin API rate limit: max 60 requests per 15 minutes per IP
const adminApiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many admin requests. Please try again in a few minutes.',
  },
});

// Visitor counter increment limit: max 10 increments per 15 minutes per IP
const visitRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many visit updates from this IP.',
  },
});

module.exports = {
  helmetMiddleware,
  buildCorsMiddleware,
  sanitizeMiddleware,
  apiRateLimiter,
  agentRateLimiter,
  contactRateLimiter,
  adminLoginRateLimiter,
  adminApiRateLimiter,
  visitRateLimiter,
};
