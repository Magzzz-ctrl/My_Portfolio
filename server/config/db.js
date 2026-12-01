const mongoose = require('mongoose');

let lastDbError = null;

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    lastDbError = null;
    return true;
  }

  const rawUri = process.env.MONGO_URI || process.env.MONGODB_URI;
  const mongoUri = typeof rawUri === 'string' ? rawUri.trim().replace(/^["']|["']$/g, '') : '';

  if (!mongoUri) {
    lastDbError = 'MONGO_URI is not set in environment variables.';
    console.warn('[DB]', lastDbError);
    return false;
  }

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 8000,
    });
    lastDbError = null;
    console.log('[DB] MongoDB connected securely.');
    return true;
  } catch (err) {
    lastDbError = err.message;
    console.error('[DB] MongoDB connection failed:', err.message);
    return false;
  }
}

function getDBStatus() {
  return mongoose.connection.readyState === 1;
}

function getLastDBError() {
  return lastDbError;
}

module.exports = { connectDB, getDBStatus, getLastDBError };
