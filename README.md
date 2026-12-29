# Eissa AI Story Designer

Arabic-first, responsive social design studio for Facebook Stories and square posts. Built with React and Vite.

## Included in v2.0
- Dedicated Effects panel with neon, gradient, outline and deep-shadow typography presets.
- Ready-made text color palette and quick background presets.
- Decorative sticker library available from the Elements and Effects panels.
- Gold, neon and soft image frames with live preview.
- Responsive four-tab creative workspace.

## Included in v1.0
- Arabic RTL interface and English toggle.
- Story 9:16 and square post 1:1 canvases.
- Six editable gradient starter templates.
- Add, select, drag, duplicate and delete text/image elements.
- Text content, size, color, weight and alignment controls.
- Upload local images and set custom backgrounds.
- High-resolution PNG export.
- Browser-local project and prompt library.
- Optional OpenAI-compatible text generation.
- Optional Hugging Face Inference image generation.

## Run locally
Requires Node.js 18 or newer.

    npm install
    npm run dev

For production:

    npm run build
    npm run preview

The build output is in dist/.

## Deploy to Vercel
Import this repository, choose the Vite preset, use npm run build as the build command and dist as the output directory.

## AI setup
Open Settings in the app.

Text generation requires an OpenAI-compatible API base URL, API key and model. The app calls POST /chat/completions and expects the standard OpenAI Chat Completions response shape. The provider must allow browser CORS requests.

Image generation requires a Hugging Face access token and text-to-image model ID. Model availability, permissions, cold starts and quotas can affect results.

## Security warning
This is a browser-only MVP. API keys are saved in this browser's local storage and sent directly from the browser. Do not use this pattern for a public multi-user SaaS. A production service must proxy AI requests through a backend, keep secrets in server environment variables, and add authentication and rate limiting.

Projects and prompts are local to one browser and do not sync between devices.

## Continue development from another ChatGPT account
1. Open this repository: https://github.com/Eissa07/Eissa-AI-Story-Designer
2. Sign in to the GitHub account that has access to the repository and connect GitHub in the new ChatGPT account.
3. Ask ChatGPT to inspect the `main` branch before editing, then continue from the latest commit. Keep Vercel connected to this repository for automatic deployments.

## Current limitations and roadmap
The current version does not yet include a multi-user backend, cloud sync, undo/redo history, advanced layer ordering, custom font library, background removal, billing or team collaboration. These belong in later releases.

See docs/FEATURES_AR.md for the Arabic feature guide and roadmap.
