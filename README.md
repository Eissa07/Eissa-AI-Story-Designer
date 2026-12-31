# Eissa AI Story Designer

A responsive Arabic-first social design studio built with React + Vite. It works offline for core editing and background generation; AI is optional.

## What's included

- Arabic RTL by default with an English LTR switch.
- Cairo Arabic typography, editable text, stickers, shapes and uploaded images.
- Automatic Arabic text cleanup and line wrapping without an AI key.
- Long text is split into multiple editable pages to preserve readable type sizes.
- **40 original, text-free CSS background templates** across spiritual, luxury, floral, night-sky, nature, ocean, celebration, minimal, geometric and sunset categories.
- Searchable template library; applying a background does not insert sample quotations.
- Story 1080×1920, square 1080×1080 and landscape 1200×630 layouts.
- PNG and JPG export using the browser canvas renderer.
- Drag and reposition elements, undo/redo history, text effects, image frames, local project save/open and saved prompts.
- Optional server-side AI routes for text and image generation.
- Protected owner dashboard for provider status and connection tests.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

Build and preview the production version:

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Open the GitHub repository and import it into Vercel.
2. Select the Vite framework preset.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Add the server environment variables described in [ENVIRONMENT_SETUP.md](./ENVIRONMENT_SETUP.md).
6. Deploy. Future commits to `main` can trigger automatic deployments when Git integration is connected.

## AI is optional

Background generation and local formatting do not call an AI provider. If no keys are configured, these features remain available.

For optional AI providers, add credentials only in Vercel Project Settings → Environment Variables. Never put real secrets in frontend variables or commit them to GitHub. See [ENVIRONMENT_SETUP.md](./ENVIRONMENT_SETUP.md) for provider names, secret/config distinctions and owner dashboard details.

## Local data and privacy

Projects and saved prompts are stored in the current browser's local storage. They do not automatically sync across devices or browsers. Uploaded images are embedded in the locally saved project data; very large images may use substantial browser storage.

## Quality checks

The repository includes a GitHub Actions workflow that runs `npm install` and `npm run build` on pushes and pull requests to `main`. A green build confirms compilation; it does not replace manual visual testing on mobile browsers and actual export checks.

## Project links

- Live application: https://eissa-ai-story-designer.vercel.app
- Source code: https://github.com/Eissa07/Eissa-AI-Story-Designer
