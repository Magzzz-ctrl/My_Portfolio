const mongoose = require('mongoose');

const siteStatsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      default: 'portfolio',
      trim: true,
    },
    totalVisits: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    lastVisitedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SiteStats', siteStatsSchema);
