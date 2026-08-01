# Automated Resume Reader

AI-style resume screening and analysis platform — runs locally or on your server.

This repository contains a Vite + React frontend and a Node.js + Express backend (in `backend/`). The frontend extracts PDF/TXT text in the browser and sends text to the backend for deterministic, rule-based analysis (no external AI APIs required).

## Quick start (local)

1. Install dependencies (root + backend):

```bash
# from project root
npm install

# then install backend deps
cd backend
npm install
```

2. Start the backend:

```bash
cd backend
npm start
# backend runs on http://localhost:5000 by default
```

3. Start the frontend (dev):

```bash
# from project root
npm run dev
# open the URL Vite prints (default http://localhost:3000)
```

In development, the frontend proxies `/api/*` to `http://localhost:5000` (see `vite.config.ts`).

## Deploy

Recommended setup for production:

- Backend: Render (web service)
- Frontend: Vercel (static site)

### Backend → Render

1. `render.yaml` is included in the repo to create a Node web service named `automated-resume-reader-backend`.
2. In Render, create a new Web Service or let Render detect the manifest on connect. The manifest runs `cd backend && npm install` then `cd backend && npm start`.
3. Render provides the public URL and sets `PORT` automatically.

If you prefer the backend to also serve the frontend, update the service's build command to run `npm run build` at the repo root before starting the backend.

### Frontend → Vercel

1. `vercel.json` is included and configures Vercel to run `npm run build` (uses `@vercel/static-build`) and serve the `dist/` directory.
2. In the Vercel dashboard, import the repository and create a new project. Vercel will use `vercel.json` to build and deploy the frontend.
3. If the frontend should call your Render backend, set an environment variable in Vercel or configure `VITE_API_BASE_URL` when building:

```bash
VITE_API_BASE_URL=https://your-render-backend.onrender.com/api npm run build
```

## API

- `GET /api/health` → `{ status: "ok", requiresApiKey: false, engine: "local-rule-based" }`
- `POST /api/analyze` → `{ jobDescription: string, resumes: [{ fileName, text }] }` → array of `{ fileName, analysis }`
- `POST /api/analyze/upload` → multipart/form-data upload for file-based clients
- `POST /api/rewrite` → `{ resumeText, jobDescriptionText }` → `{ rewrittenText }`

## Notes

- This is a deterministic, rule-based system (not an LLM); accuracy depends on the built-in dictionaries and heuristics in `backend/src/`.
- The repo intentionally does not commit build artifacts (`dist/`) — Render and Vercel build on deploy.

## Tech stack

- Frontend: React + Vite + TypeScript
- Backend: Node.js + Express
- Local NLP: `natural`, `pdf-parse`

---
If you want, I can:
- Update `render.yaml` so the backend build also runs the frontend build (single service), or
- Create a separate Render static site for the frontend and a web service for the backend.
Tell me which you'd like and I'll apply the change and push it.
