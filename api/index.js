const { app } = require('../server/server');
const { connectDB, getDBStatus } = require('../server/config/db');
const { ensurePortfolioSeeded } = require('../server/seed/seedPortfolio');

let initPromise = null;

async function ensureInitialized() {
  if (getDBStatus()) return;

  if (!initPromise) {
    initPromise = (async () => {
      const connected = await connectDB();
      if (connected) {
        await ensurePortfolioSeeded();
      } else {
        // Allow future requests to retry if initial connection failed
        initPromise = null;
      }
    })().catch((err) => {
      initPromise = null;
      console.error('[Vercel Init Error]:', err.message);
    });
  }
  return initPromise;
}

module.exports = async (req, res) => {
  await ensureInitialized();
  return app(req, res);
};
