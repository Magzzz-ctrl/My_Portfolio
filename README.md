Nagesha H — MERN Stack Portfolio & Smiley AI
A security-hardened MERN (MongoDB, Express, React, Node.js) developer portfolio featuring a minimalist editorial UI, a honeypot-protected contact form, and Smiley AI, a strictly read-only Groq-powered portfolio assistant.

Features
Modern React + Vite frontend
Express + MongoDB backend
Groq-powered AI assistant
Honeypot spam protection
Helmet security headers
Rate limiting
MongoDB sanitization
Strict CORS configuration
Vercel deployment ready


Tech Stack

Frontend:
React 19
Vite 6
Tailwind CSS 4
Lucide React

Backend:
Node.js
Express 4
Mongoose 8
Groq SDK
Database
MongoDB Atlas / Local MongoDB
Security
Helmet CSP
Strict CORS
Express Rate Limit
Express Mongo Sanitize
10KB JSON payload limit
Honeypot spam trap
XML prompt-injection delimiters
Deployment
Vercel
Static frontend (client/dist)
Serverless API (api/index.js)


Environment Variables
Create:

server/.env
MONGO_URI=your_mongodb_connection_string
GROQ_API_KEY=your_groq_api_key
PORT=5000
Installation
Install dependencies:

npm install --prefix server
npm install --prefix client
Start frontend + backend:

node dev.js
Utility Commands
View contact messages:

.\view-messages.cmd
Run API smoke tests:

node server/scripts/smokeTest.js
Security Highlights
Zero Client Secrets
No API keys exposed to the frontend
All AI requests are routed through the backend
Hardened API
Helmet security headers
Strict CORS
Rate limiting
NoSQL injection sanitization
Payload size restrictions
Read-Only Smiley AI
XML-delimited queries
500-character input limit
Server-clamped token limits
Safe plain-text rendering
Contact Form Protection
Input validation
Honeypot spam detection
Deployment
MongoDB Atlas
Allow:

0.0.0.0/0
for Vercel serverless access.

Vercel
Import repository
Set Root Directory to .
Configure environment variables
Deploy
License
MIT License
