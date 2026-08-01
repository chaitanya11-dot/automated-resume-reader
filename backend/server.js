const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const analyzeRoutes = require("./src/routes/analyze");
const rewriteRoutes = require("./src/routes/rewrite");

const app = express();
const PORT = process.env.PORT || 5000;
const distPath = path.join(__dirname, "..", "dist");
const serveStatic = fs.existsSync(distPath);

app.use(cors());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", requiresApiKey: false, engine: "local-rule-based" });
});

app.use("/api", analyzeRoutes);
app.use("/api", rewriteRoutes);

app.use("/api", (req, res) => {
  res.status(404).json({ error: `No API route for ${req.method} ${req.path}` });
});

if (serveStatic) {
  app.use(express.static(distPath));
  app.get(/^(?!\/api).*/, (_req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

app.use((err, req, res, _next) => {
  console.error("Unhandled error:", err);
  res.status(err.status || 500).json({ error: err.message || "Internal server error." });
});

app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});
