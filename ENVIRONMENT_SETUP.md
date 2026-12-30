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

## Multi-provider text AI (automatic fallback)

You can connect one or more text providers. The app tries the selected primary provider first; if it returns an error, it can try the other configured providers in order.

| Variable | Kind | Default / purpose |
|---|---|---|
| `GROQ_API_KEY` | Secret | Groq credential |
| `GROQ_MODEL` | Config | Optional Groq model override |
| `OPENROUTER_API_KEY` | Secret | OpenRouter credential |
| `OPENROUTER_MODEL` | Config | Optional OpenRouter model; default `openai/gpt-oss-120b` |
| `GEMINI_API_KEY` | Secret | Google AI Studio Gemini credential |
| `GEMINI_MODEL` | Config | Optional Gemini model; default `gemini-2.5-flash` |
| `AI_PRIMARY_PROVIDER` | Config | `groq`, `openrouter`, or `gemini`; default `groq` |
| `AI_FALLBACK_ENABLED` | Config | Set to `false` to disable fallback; otherwise enabled |

The owner dashboard can test whether each key is accepted and retrieve a current model catalog. A successful catalog test confirms API authentication and catalog access only; it does not guarantee remaining credits, model-specific generation access, or uninterrupted service. The text generation endpoint performs the actual generation and falls back when a provider request fails.

### Provider model catalogs

- Groq: `https://console.groq.com/docs/models`
- OpenRouter: `https://openrouter.ai/models`
- Google Gemini: `https://ai.google.dev/gemini-api/docs/models`

After adding or changing variables, redeploy Production. Vercel does not apply changed environment variables to deployments that already exist.
