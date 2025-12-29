LLM Integration (OpenAI)

This project supports an optional OpenAI integration for the `/api/assistant` endpoint.

Setup
1. Copy `.env.example` to `.env` in the `backend/` folder and add your OpenAI API key:

   OPENAI_API_KEY=sk-...
   # Optional: OPENAI_MODEL=gpt-4o-mini

2. Install dependencies:

   cd backend && npm install

3. Run backend in development (nodemon):

   npm run dev

Behavior
- When `OPENAI_API_KEY` is set, `/api/assistant` will forward questions to the configured model and return the LLM's reply in the `answer` field and set `source: 'llm'` in the response.
- The endpoint falls back to local keyword-based answers if the LLM call fails or if no API key is configured.
- A simple rate limiter is applied to the assistant endpoint to prevent abuse.

Security
- Do NOT commit the `.env` with your API key. Use environment management in production.
