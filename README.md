# Emna Khelifi | Portfolio

Personal portfolio of **Emna Khelifi**, final-year Software Architecture Engineering student at ESPRIT, looking for a **6-month PFE internship** in full-stack development, DevOps/CI-CD and AI LLM agents.

## AI assistant setup

1. Copy `.env.example` to `.env.local`.
2. Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/apikey) and add it as `GEMINI_API_KEY` in `.env.local`. Do not prefix it with `VITE_`; the key is used only by the serverless function.
3. Run the app and API locally with `npx vercel dev`.
4. For deployment, add `GEMINI_API_KEY` to the project's Vercel environment variables and redeploy.

The EmailJS variables in `.env.local` are used by the contact form and can be filled from your EmailJS account.

The assistant applies an in-memory limit of 10 requests per minute per IP on each warm serverless instance.


