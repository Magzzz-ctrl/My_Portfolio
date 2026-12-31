# Nagesha H — Developer Portfolio & Smiley AI

![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express_4-339933?style=flat-square&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_8-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Deployed-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

A full-stack MERN portfolio (**Full Stack Developer | Data Science | AI/ML | AI Application Developer**) built with security hardening, dynamic MongoDB content delivery, a protected contact pipeline, and **Smiley AI** — a strictly read-only, Groq-powered assistant that answers visitor questions solely from public portfolio data.

**Live Site:** [nagesha-h-portfolio.vercel.app](https://nagesha-h-portfolio.vercel.app) &nbsp;|&nbsp; **LinkedIn:** [linkedin.com/in/nagesh-h](https://www.linkedin.com/in/nagesh-h) &nbsp;|&nbsp; **GitHub:** [github.com/Magzzz-ctrl](https://github.com/Magzzz-ctrl)

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Architecture & Project Structure](#architecture--project-structure)
- [Security Design](#security-design)
- [API Reference](#api-reference)
- [Local Setup](#local-setup)
- [Scripts & Verification](#scripts--verification)
- [Deployment](#deployment)
- [License](#license)
- [Contact](#contact)

---

## Overview

- **Responsive Portfolio Interface:** Editorial layout featuring a Hero with an animated neon-border **Target Roles & Focus** card (`Full Stack Developer`, `Data Science`, `AI/ML`, `AI Application Developer`), About, 7 Technical Skills categories (including AI Integration, Excel, Vercel, and Render), Filterable Projects, **Achievements** (Smart India Hackathon 1st place in college internal round), aligned 3-column Education & Certifications grids (7 verified certificates with interactive preview modal and verification links), Contact form, and an interactive printable Resume modal.
- **Live Resume Preview:** Displays current CGPA (`8.55 / 10`), projects, skills, education timeline, verified certifications, strengths, interests, languages, and direct Email/LinkedIn/GitHub links synced from portfolio data.
- **Resilient Content Delivery:** Portfolio content is served from MongoDB via `GET /api/portfolio`, with automatic fallback to static seed data when the database connection is unavailable.
- **Read-Only AI Assistant (Smiley):** Answers recruiter and visitor inquiries strictly within portfolio scope using the Groq SDK with automatic model fallback and prompt-injection defenses.
- **Hardened Contact Pipeline & Private Admin Portal:** Server-side input validation, write-only public persistence (`POST /api/contact`), hidden honeypot spam trap, and a password-protected `/admin` inbox (`HttpOnly`, `SameSite=Strict` signed session cookie) to read, search, filter, update status (`New` / `Read` / `Replied`), and delete inquiries right in the browser.
- **Single-Repo Serverless Deployment:** Configured for Vercel with static asset hosting (`client/dist`) and a serverless Express entry point (`api/index.js`).

### Showcased Projects

| Project | Stack Summary | Live Link |
| --- | --- | --- |
| **My_Prints: Custom T-Shirt Printing Web Application (MERN + AI)** | React (Vite), Tailwind CSS, Zustand, Node.js, Express.js, MongoDB Atlas, Cloudinary, Groq AI, Web Speech API, Zod, Vercel, Render | [my-prints-brown.vercel.app](https://my-prints-brown.vercel.app) |
| **I Am Astronaut — Space Mission 2026** | HTML5 Canvas, JavaScript (ES6+), Modular OOP, Tailwind CSS, CSS3, Netlify | [space-mission2026.netlify.app](https://space-mission2026.netlify.app) |

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite 6, Tailwind CSS v4, Lucide React, DOMPurify |
| **Backend** | Node.js, Express 4, Mongoose 8, Groq SDK, dotenv |
| **Database** | MongoDB Atlas / Local MongoDB |
| **Security** | Helmet (CSP), CORS, `express-rate-limit`, `express-mongo-sanitize` |
| **Hosting** | Vercel (static frontend + serverless API) |

---

## Architecture & Project Structure

```text
React Frontend (client/)
        │
        │  /api/*  (Vite proxy in dev · Vercel rewrite in prod)
        ▼
Express API (server/ · api/index.js)
  ├── Helmet · Strict CORS · 10kb Limit · Mongo Sanitize · Rate Limits
  ├── GET  /api/health       -> Runtime health & config status
  ├── GET  /api/portfolio    -> Read-only MongoDB query (+ static fallback)
  ├── POST /api/contact      -> Validated write-only persistence (+ honeypot)
  └── POST /api/agent/chat   -> Read-only Groq AI agent (XML-delimited prompt)
```

```text
My_Portfolio/
├── api/
│   └── index.js                     # Vercel serverless Express handler
├── client/
│   ├── public/
│   │   ├── certificates/            # Optional local certificate PDFs/images for modal preview
│   │   └── profile.jpg
│   ├── src/
│   │   ├── components/
│   │   │   ├── AboutSection.jsx
│   │   │   ├── AdminPortal.jsx      # Private /admin messages portal
│   │   │   ├── CertificateModal.jsx # In-page certificate preview & verification modal
│   │   │   ├── ContactSection.jsx
│   │   │   ├── EducationCertsSection.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProjectsSection.jsx
│   │   │   ├── ResumeModal.jsx
│   │   │   ├── SkillsSection.jsx
│   │   │   └── SmileyChat.jsx
│   │   ├── data/
│   │   │   └── fallbackPortfolio.js
│   │   ├── utils/
│   │   │   └── safeRender.js        # DOMPurify HTML sanitization helper
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/
│   │   └── db.js                    # Cached Mongoose connection management
│   ├── data/
│   │   └── portfolioSeedData.js     # Portfolio seed & fallback dataset
│   ├── middleware/
│   │   └── security.js              # Helmet, CORS, sanitization, rate limits
│   ├── models/
│   │   ├── ContactMessage.js
│   │   ├── Portfolio.js
│   │   └── SiteStats.js
│   ├── routes/
│   │   ├── admin.js                 # Protected /api/admin/* inbox endpoints
│   │   ├── agent.js
│   │   ├── analytics.js             # Privacy-friendly visitor counter
│   │   ├── contact.js
│   │   └── portfolio.js
│   ├── scripts/
│   │   ├── smokeTest.js             # API, limit, honeypot & injection tests
│   │   └── viewMessages.js          # Admin CLI viewer for contact inquiries
│   ├── seed/
│   │   └── seedPortfolio.js         # Upserts portfolio document into MongoDB
│   ├── services/
│   │   └── smileyAgent.js           # Read-only Groq AI service
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── scripts/
│   ├── dev.js                       # Concurrent local dev runner
│   ├── start.cmd                    # Windows launcher for dev.js
│   └── view-messages.cmd            # Windows launcher for viewMessages.js
├── package.json                     # Root convenience scripts
└── vercel.json                      # Vercel build and routing rules
```

---

## Security Design

- **No Client-Side Secrets:** Database credentials and LLM API keys reside exclusively in server environment variables. No secrets are prefixed with `VITE_` or shipped to the browser.
- **HTTP & Payload Hardening:**
  - `helmet` with explicit Content Security Policy and `strict-origin-when-cross-origin` referrer policy.
  - `x-powered-by` header disabled and centralized error handler that suppresses stack traces.
  - Strict origin-checked CORS (`FRONTEND_URL` plus Vercel deployment origins in production).
  - Request body size capped at `10kb` for both JSON and URL-encoded payloads.
  - `express-mongo-sanitize` neutralizes NoSQL injection operators.
- **Tiered Rate Limiting:** Per-IP limits enforced at `100` requests / 15 min (general API), `10` requests / 15 min (Smiley AI), and `5` requests / 15 min (contact form).
- **Read-Only AI Guardrails (Smiley):**
  - Granted strictly read-only access to public portfolio data; no database write, shell, or file tools.
  - Strips control characters and delimiter tags, caps visitor input at `500` characters, and isolates input within `<user_query>...</user_query>` XML tags.
  - Clamps output tokens server-side (`450`, max `500`), limits conversation history to `4` turns, and enforces off-topic refusal in the system prompt.
  - Renders AI responses as plain text via React escaping (with `safeRender.js` providing `DOMPurify` sanitization for formatted HTML if enabled).
  - Supports graceful model fallback (`openai/gpt-oss-20b`, `openai/gpt-oss-120b`, `qwen/qwen3.8-27b`, `allam-2-7b`).
- **Contact Form Integrity:** Server-side field sanitization, length/email validation, write-only endpoint (no public GET), and a silent hidden honeypot field (`companyWebsite`).

---

## API Reference

| Method | Endpoint | Rate Limit | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | 100 / 15 min | Returns service, database connectivity, and AI configuration booleans (zero secrets exposed). |
| `GET` | `/api/portfolio` | 100 / 15 min | Returns public portfolio data (`source: "mongodb"` or `"fallback"`). |
| `GET` | `/api/analytics/visits` | 100 / 15 min | Returns the privacy-friendly total portfolio visit count (no PII). |
| `POST` | `/api/analytics/visit` | 10 / 15 min | Atomically increments total portfolio visits (deduplicated per session client-side). |
| `POST` | `/api/contact` | 5 / 15 min | Validates and persists a contact message to MongoDB (`201 Created`). |
| `POST` | `/api/agent/chat` | 10 / 15 min | Accepts `{ message, history? }` (message truncated to 500 chars) and returns `{ agent, reply }`. |
| `GET` | `/api/admin/session` | 60 / 15 min | Returns `{ configured, authenticated }` for the private `/admin` portal. |
| `POST` | `/api/admin/login` | 8 / 15 min | Authenticates with `ADMIN_PASSWORD` and sets an `HttpOnly`, `SameSite=Strict` signed cookie. |
| `POST` | `/api/admin/logout` | 60 / 15 min | Clears the admin session cookie. |
| `GET` | `/api/admin/messages` | 60 / 15 min | *(Protected)* Lists, searches, and summarizes contact inquiries (`status` / `q` filters). |
| `PATCH` | `/api/admin/messages/:id` | 60 / 15 min | *(Protected)* Updates inquiry status (`new`, `read`, or `replied`). |
| `DELETE` | `/api/admin/messages/:id` | 60 / 15 min | *(Protected)* Deletes a contact inquiry. |

---

## Local Setup

### Prerequisites

- **Node.js** 18.11 or later (required for `node --watch`)
- **MongoDB** Atlas cluster or local MongoDB instance *(optional for UI preview; required for seeding and contact form storage)*
- **Groq API Key** *(required for Smiley AI responses)*

### 1. Clone and Install Dependencies

```bash
git clone https://github.com/Magzzz-ctrl/My_Portfolio.git
cd My_Portfolio

npm install --prefix server
npm install --prefix client
```

### 2. Configure Environment Variables

Create `server/.env` based on `server/.env.example`:

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string_here
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=openai/gpt-oss-20b
```

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | No | Express server port (default: `5000`) |
| `NODE_ENV` | No | Runtime environment (`development` or `production`) |
| `FRONTEND_URL` | Recommended | Comma-separated allowed CORS origin(s) |
| `MONGO_URI` | For DB features | MongoDB connection string (`MONGODB_URI` is also accepted) |
| `GROQ_API_KEY` | For Smiley AI | Groq API key used solely on the server |
| `GROQ_MODEL` | No | Preferred Groq model identifier (default: `openai/gpt-oss-20b`) |
| `ADMIN_PASSWORD` | For `/admin` portal | Private password required to access the `/admin` contact messages portal |
| `ADMIN_SESSION_SECRET` | No | Optional 32+ char secret for signing admin session cookies |

### 3. Seed MongoDB

```bash
npm run seed
```

Startup seeding only inserts a record when no portfolio document exists. Re-run `npm run seed` after modifying `server/data/portfolioSeedData.js` to upsert updates into an existing database.

### 4. Start the Application

Run both the Express API and Vite dev server concurrently:

```bash
npm run dev
```
*(Runs `node scripts/dev.js`.)*

Alternatively, run them in separate terminals:

```bash
# Terminal 1 — Backend (http://localhost:5000)
npm run server

# Terminal 2 — Frontend (http://localhost:5173)
npm run client
```

---

## Scripts & Verification

| Command | Purpose |
| --- | --- |
| `npm run dev` | Launch backend (watch mode) and Vite dev server together (`scripts/dev.js`) |
| `npm run server` | Run Express backend only with auto-reload |
| `npm run client` | Run Vite frontend dev server only |
| `npm run build` | Build production frontend bundle to `client/dist` |
| `npm start` | Start Express backend (serves `client/dist` when `NODE_ENV=production`) |
| `npm run seed` | Upsert `server/data/portfolioSeedData.js` into MongoDB |
| `npm run messages` | Print the 50 most recent contact inquiries from MongoDB |
| `npm run test:smoke` | Verify health, portfolio, validation, payload limits, honeypot, and prompt-injection handling |

*On Windows, `scripts/start.cmd` and `scripts/view-messages.cmd` provide direct shortcuts. If PowerShell blocks `npm` scripts, use `npm.cmd`.*

---

## Deployment

### MongoDB Atlas

1. Create a database user scoped strictly to this application's database with read/write privileges.
2. Configure **Network Access** for your serverless environment (use restricted static/VPC egress IPs where supported, or scoped access paired with strong credentials for standard Vercel serverless deployments).

### Vercel

1. Import the repository into Vercel with **Root Directory** set to `.`.
2. `vercel.json` defines the full build and routing pipeline:
   - **Install command:** `npm install --prefix server && npm install --prefix client`
   - **Build command:** `npm run build --prefix client`
   - **Output directory:** `client/dist`
   - **Rewrites:** `/api/(.*)` routes to `/api/index.js`; all other paths fall back to `/index.html`.
3. Configure environment variables in **Project Settings → Environment Variables**:
   - `MONGO_URI`
   - `GROQ_API_KEY`
   - `GROQ_MODEL` *(optional)*
   - `FRONTEND_URL` *(e.g., `https://nagesha-h-portfolio.vercel.app`)*
   - `NODE_ENV=production`
4. Deploy. Whenever `server/data/portfolioSeedData.js` changes, run `npm run seed` against the target database to keep live content synchronized.

---

## License

This project is released under the MIT License.

---

## Contact

**Nagesha H** — Computer Science & Engineering Undergraduate, Bangalore, India

- **Portfolio:** [nagesha-h-portfolio.vercel.app](https://nagesha-h-portfolio.vercel.app)
- **Email:** [nageshnagesh43790@gmail.com](mailto:nageshnagesh43790@gmail.com)
- **LinkedIn:** [linkedin.com/in/nagesh-h](https://www.linkedin.com/in/nagesh-h)
- **GitHub:** [github.com/Magzzz-ctrl](https://github.com/Magzzz-ctrl)
