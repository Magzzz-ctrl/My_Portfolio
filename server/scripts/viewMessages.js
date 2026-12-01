const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { connectDB } = require('../config/db');
const ContactMessage = require('../models/ContactMessage');

(async () => {
  const connected = await connectDB();
  if (!connected) {
    console.error('Could not connect to MongoDB. Check MONGO_URI in server/.env');
    process.exit(1);
  }

  try {
    const messages = await ContactMessage.find({})
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    if (messages.length === 0) {
      console.log('\nNo visitor messages found in MongoDB yet.\n');
    } else {
      console.log(`\n=== Visitor Contact Messages (${messages.length}) ===\n`);
      messages.forEach((msg, index) => {
        console.log(`#${index + 1} | ${new Date(msg.createdAt).toLocaleString()}`);
        console.log(`From   : ${msg.name} <${msg.email}>`);
        console.log(`Subject: ${msg.subject}`);
        console.log(`Message: ${msg.message}`);
        console.log('--------------------------------------------------');
      });
    }
  } finally {
    process.exit(0);
  }
})();
