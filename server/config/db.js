const mongoose = require('mongoose');

let isConnected = false;

async function connectDB() {
  if (isConnected) return true;

  const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
  if (!mongoUri) {
    console.warn('[DB] MONGO_URI is not configured. Running with read-only fallback portfolio data.');
    return false;
  }

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    console.log('[DB] MongoDB connected securely.');
    return true;
  } catch (err) {
    console.error('[DB] MongoDB connection failed:', err.message);
    return false;
  }
}

function getDBStatus() {
  return mongoose.connection.readyState === 1;
}

module.exports = { connectDB, getDBStatus };
