# Resume Reader Backend

Local, key-free API that powers the resume/JD matching, ATS analysis, and
resume tailoring — no external AI service involved.

## Run

```bash
npm install
npm start        # http://localhost:5000
```

or `npm run dev` for auto-restart on file changes (Node's built-in `--watch`).

## Endpoints

See the top-level README for full request/response shapes.

## Project layout

```
server.js                  Express app entrypoint
src/routes/analyze.js      POST /api/analyze, /api/analyze/upload
src/routes/rewrite.js      POST /api/rewrite
src/services/matcher.js    hard/soft match scoring
src/services/atsAnalyzer.js ATS heuristics
src/services/certifications.js  certification gap detection
src/services/learningResources.js  learning link lookup
src/services/suggestions.js  improvement suggestions + missing-project inference
src/services/rewriter.js   rule-based resume tailoring
src/services/textUtils.js  skill extraction / text normalization helpers
src/services/textExtractor.js  PDF/TXT extraction for the /upload path
src/data/skillsData.js     skills dictionary, aliases, certifications, learning links
```
