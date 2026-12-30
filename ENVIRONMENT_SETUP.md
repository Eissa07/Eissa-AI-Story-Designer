# Eissa AI Story Designer — secure environment setup

Open the Vercel Environment Variables page:
https://vercel.com/eissaaly07-7086s-projects/eissa-ai-story-designer/settings/environment-variables

Add these variables to **Production** (and Preview/Development if you use them). Choose **Secret** for credentials.

| Variable | Type | Purpose |
|---|---|---|
| `GROQ_API_KEY` | Secret | Groq API key for Arabic copy generation |
| `TEXT_MODEL` | Config | Model ID; default is `llama-3.3-70b-versatile` |
| `ADMIN_PASSWORD` | Secret | Owner dashboard password; choose a new unique password |
| `ADMIN_SESSION_SECRET` | Secret | Long random secret used to sign the owner session |
| `HF_TOKEN` | Secret | Hugging Face token for image generation |
| `IMAGE_MODEL` | Config | Image model ID; default is `black-forest-labs/FLUX.1-schnell` |

Generate an independent session secret locally with:
```bash
openssl rand -hex 32
```

Do not commit real values to GitHub, paste them into chat, or use a `VITE_` prefix for secrets. After saving variables in Vercel, redeploy Production; changes do not apply to deployments that already exist.

The owner dashboard is opened from the lock icon in the app header. It reports whether services are configured but never returns secret values. It does not create or edit Vercel environment variables directly; use the secure Vercel dashboard link for that.

## Security notes
- AI requests are proxied through Vercel serverless functions. Provider keys are not sent to browser JavaScript.
- The owner session is an eight-hour, HttpOnly, Secure, SameSite=Strict signed cookie.
- The initial owner password mentioned in a chat should not be reused for other accounts. Set a fresh, unique password in Vercel.
- Set a strong `ADMIN_SESSION_SECRET`; changing it invalidates existing sessions.
