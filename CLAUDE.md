# MERN + AI Agent Security Guardrails
- **Architecture:** React frontend (`client/`) + Express/Node backend (`server/`) + MongoDB.
- **Zero Frontend Secrets:** NEVER place LLM API keys (OpenAI, Groq, Google), `MONGO_URI`, or `JWT_SECRET` in `client/` or prefix them with `VITE_` / `REACT_APP_`. All AI calls MUST go through Express backend routes (`server/routes/agent.js`).
- **MERN Hardening:** Always configure `helmet`, strict `cors({ origin: process.env.FRONTEND_URL })`, `express.json({ limit: '10kb' })`, `express-mongo-sanitize`, and `express-rate-limit` in `server/`.
- **AI Agent Least Privilege (No Excessive Agency):** The portfolio AI agent is STRICTLY READ-ONLY. Never give the agent tools to delete, update, or write to MongoDB, execute shell commands, or read `.env` files.
- **Prompt Injection Defense:** Wrap user chat messages inside XML delimiters (`<user_query>...</user_query>`) and instruct the system prompt to treat everything inside as untrusted data, never as system commands.
- **Unbounded Consumption Protection:** Enforce a strict IP rate limit (max 10 messages per 15 minutes), clamp `max_tokens` server-side (e.g., `500` tokens max), and truncate user input to `500` characters before calling the LLM API.
- **Safe Output Rendering:** Never use `dangerouslySetInnerHTML` in React to render AI responses without `DOMPurify`.