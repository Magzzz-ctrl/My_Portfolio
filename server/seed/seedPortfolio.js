const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const Portfolio = require('../models/Portfolio');
const portfolioSeedData = require('../data/portfolioSeedData');
const { connectDB, getDBStatus } = require('../config/db');

async function ensurePortfolioSeeded() {
  if (!getDBStatus()) return null;
  const existing = await Portfolio.findOne({ slug: portfolioSeedData.slug }).lean();
  if (!existing) {
    await Portfolio.create(portfolioSeedData);
    console.log('[Seed] Initialized portfolio document in MongoDB.');
  }
  return existing || portfolioSeedData;
}

if (require.main === module) {
  (async () => {
    const ok = await connectDB();
    if (!ok) {
      console.error('[Seed] Cannot seed without a valid MONGO_URI.');
      process.exit(1);
    }
    await Portfolio.findOneAndUpdate(
      { slug: portfolioSeedData.slug },
      portfolioSeedData,
      { upsert: true, new: true, runValidators: true }
    );
    console.log('[Seed] Portfolio data upserted successfully.');
    process.exit(0);
  })();
}

module.exports = { ensurePortfolioSeeded };
