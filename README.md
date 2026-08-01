# Automated Resume Reader

<<<<<<< HEAD
AI-style resume screening and analysis platform — **runs 100% locally, no API keys, no external AI service, no signup.**

This version replaces the original Gemini API-based flow with a local Node/Express backend.
The frontend still extracts PDF/TXT text in the browser, and the backend performs all matching, scoring, and ATS analysis locally.

## How it works

- **Frontend**: React + Vite, browser-side PDF/TXT extraction via `pdf.js`.
- **Backend**: Node.js + Express, rule-based NLP scoring and analysis.
- **No external AI service**: all resume analysis runs on-device or on your server.

## Run locally

### 1. Install dependencies

From the project root:

```bash
npm install
```

Then install backend dependencies:

```bash
cd backend
npm install
```

### 2. Start the backend

```bash
cd backend
npm start
```

Default backend URL:

```text
http://localhost:5000
```

### 3. Start the frontend in development

From the project root:

```bash
npm run dev
```

Open the URL Vite prints (default `http://localhost:3000`). In dev mode, `/api/*` requests are proxied to `http://localhost:5000` automatically.

## Production deploy

### Option A: Serve frontend from backend

1. Build the frontend from the project root:

```bash
npm run build
```

2. Start the backend:

```bash
cd backend
npm start
```

The backend is configured to serve the generated `dist/` frontend files when they exist.

### Option B: Deploy frontend and backend separately

If the frontend and backend are served from different origins, set `VITE_API_BASE_URL` before building the frontend:

```bash
VITE_API_BASE_URL=https://your-backend.example.com/api npm run build
```

Then deploy the static `dist/` folder separately and make sure the frontend points to the backend's API.

## API

- `GET /api/health`
  - Response: `{ status: "ok", requiresApiKey: false, engine: "local-rule-based" }`
- `POST /api/analyze`
  - Request: `{ jobDescription: string, resumes: [{ fileName, text }] }`
  - Response: array of `{ fileName, analysis }`
- `POST /api/analyze/upload`
  - Multipart form upload version for file-based clients.
- `POST /api/rewrite`
  - Request: `{ resumeText, jobDescriptionText }`
  - Response: `{ rewrittenText }`

## Notes

- This is a deterministic, rule-based system, not an LLM.
- Skill matching depends on `backend/src/data/skillsData.js`.
- "Soft match" uses TF-IDF cosine similarity, not semantic inference.
- Certification detection and learning-resource suggestions are static, local rules.

## Tech stack

- Frontend: React + Vite + TypeScript
- Backend: Node.js + Express
- Local NLP: `natural`, `pdf-parse`
=======
AI-powered resume screening and analysis platform built with React + Vite.

## Features
- Bulk resume upload
- Job description matching
- AI scoring & feedback
- Modern dashboard UI

## Tech Stack
- React
- Vite
- TypeScript
>>>>>>> 3ba8ff7395f6d56436e784b6810c48a1a2cd6bc3
