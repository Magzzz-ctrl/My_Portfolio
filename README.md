Nagesha H — MERN Stack Portfolio & Smiley AI

A security-hardened MERN (MongoDB, Express, React, Node.js) developer portfolio for Nagesha H, featuring a minimalist editorial UI, a honeypot-protected contact form, and Smiley AI—a strictly read-only Groq-powered portfolio assistant.

Tech Stack
Frontend: React 19, Vite 6, Tailwind CSS 4, Lucide React
Backend: Node.js, Express 4, Mongoose 8, Groq SDK
Database: MongoDB (Atlas / Local)
Security: Helmet CSP, strict CORS, 10 KB JSON body limit, express-mongo-sanitize, express-rate-limit, XML prompt-injection delimiters, honeypot spam trap
Deployment: Vercel (client/dist static CDN + api/index.js serverless handler)
Project Structure
text
My_Portfolio/
├── api/index.js                  # Vercel serverless entry point
├── client/                       # React + Vite + Tailwind frontend
│   ├── public/profile.jpg
│   └── src/
│       ├── components/           # Navbar, Hero, About, Skills, Projects, Education, Contact, SmileyChat, ResumeModal
│       ├── data/fallbackPortfolio.js
│       └── App.jsx
├── server/                       # Express + MongoDB + Groq backend
│   ├── config/db.js
│   ├── data/portfolioSeedData.js
│   ├── middleware/security.js
│   ├── models/                   # Portfolio, ContactMessage
│   ├── routes/                   # portfolio, contact, agent
│   ├── scripts/                  # smokeTest.js, viewMessages.js
│   ├── seed/seedPortfolio.js
│   └── server.js
├── dev.js                        # Runs backend & frontend together
├── start.cmd                     # Windows dev launcher
├── view-messages.cmd             # View saved visitor messages from MongoDB
└── vercel.json                   # Vercel build & rewrite config
Environment Variables (server/.env)

Create server/.env (never commit this file):
env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string_here
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=openai/gpt-oss-20b

Local Setup:

Install dependencies:
#bash
npm install --prefix server
npm install --prefix client

Start both servers:
#bash
node dev.js
(On Windows, you can also run .\start.cmd.)
Open http://localhost:5173/ in your browser.

View visitor contact messages stored in MongoDB:
#bash
.\view-messages.cmd

Run backend security & API smoke tests:
#bash
node server/scripts/smokeTest.js

Security Highlights
Zero Client Secrets: No VITE_ or REACT_APP_ keys; all AI requests route through /api/agent/chat.
Hardened API: Helmet headers, strict CORS, 10kb JSON limit, NoSQL injection sanitization, and IP rate limiting (10 messages / 15 min for Smiley AI).
Read-Only Smiley AI: XML-delimited <user_query> input, 500-character input cap, server-clamped max_tokens <= 500, and plain-text rendering without dangerouslySetInnerHTML.
Contact Form: Input validation + hidden companyWebsite honeypot field.
Vercel Deployment
In MongoDB Atlas → Network Access, allow 0.0.0.0/0 for Vercel serverless IPs.
Import the repository in Vercel with Root Directory set to ./.
Add MONGO_URI, GROQ_API_KEY, and NODE_ENV=production in Environment Variables.
Deploy and check /api/health (dbConnected: true, smileyConfigured: true).
