const { app } = require('../server/server');
const { connectDB } = require('../server/config/db');
const { ensurePortfolioSeeded } = require('../server/seed/seedPortfolio');

let initPromise = null;

async function ensureInitialized() {
  if (!initPromise) {
    initPromise = (async () => {
      await connectDB();
      await ensurePortfolioSeeded();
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
