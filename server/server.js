const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const fs = require('fs');
const { connectDB, getDBStatus, getLastDBError } = require('./config/db');
const { ensurePortfolioSeeded } = require('./seed/seedPortfolio');
const {
  helmetMiddleware,
  buildCorsMiddleware,
  sanitizeMiddleware,
  apiRateLimiter,
} = require('./middleware/security');

const portfolioRoutes = require('./routes/portfolio');
const contactRoutes = require('./routes/contact');
const agentRoutes = require('./routes/agent');
const adminRoutes = require('./routes/admin');
const analyticsRoutes = require('./routes/analytics');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Trust first proxy when deployed behind reverse proxy (Render, Railway, Nginx, etc.)
app.set('trust proxy', 1);
app.disable('x-powered-by');

// Core MERN security middleware
app.use(helmetMiddleware);
app.use(buildCorsMiddleware());
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false, limit: '10kb' }));
app.use(sanitizeMiddleware);

// General API rate limit
app.use('/api', apiRateLimiter);

// Health endpoint (exposes zero secrets)
app.get('/api/health', async (_req, res) => {
  if (!getDBStatus()) {
    await connectDB();
  }
  const dbConnected = getDBStatus();
  res.json({
    status: 'ok',
    dbConnected,
    mongoUriConfigured: Boolean(process.env.MONGO_URI || process.env.MONGODB_URI),
    dbError: dbConnected ? null : getLastDBError(),
    smileyConfigured: Boolean(
      process.env.GROQ_API_KEY || process.env.GROQ_KEY || process.env.GROQ_API
    ),
  });
});

// Routes
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/agent', agentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/analytics', analyticsRoutes);

// Serve built React client in standalone production, or redirect root in local dev
const clientDistPath = path.join(__dirname, '..', 'client', 'dist');
if (process.env.VERCEL !== '1') {
  if (process.env.NODE_ENV === 'production' && fs.existsSync(clientDistPath)) {
    app.use(express.static(clientDistPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(clientDistPath, 'index.html'));
    });
  } else {
    const devFrontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    app.get('/', (_req, res) => {
      res.redirect(devFrontendUrl);
    });
  }
}

// Centralized error handler (no stack trace leaks)
app.use((err, _req, res, _next) => {
  if (err?.message?.startsWith('CORS policy')) {
    return res.status(403).json({ error: 'Origin not permitted by CORS policy.' });
  }
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request payload exceeds 10kb limit.' });
  }
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Malformed JSON payload.' });
  }
  console.error('[Server Error]:', err.message);
  return res.status(500).json({ error: 'Internal server error.' });
});

async function startServer() {
  await connectDB();
  await ensurePortfolioSeeded();

  const server = app.listen(PORT, () => {
    console.log(`[Server] Running securely on http://localhost:${PORT}`);
  });

  const gracefulShutdown = () => {
    server.close(() => {
      process.exit(0);
    });
    setTimeout(() => process.exit(0), 2000).unref();
  };

  process.on('SIGINT', gracefulShutdown);
  process.on('SIGTERM', gracefulShutdown);

  return server;
}

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
