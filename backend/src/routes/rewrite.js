const express = require("express");
const { rewriteResume } = require("../services/rewriter");

const router = express.Router();

/**
 * POST /api/rewrite
 * Body: { resumeText: string, jobDescriptionText: string }
 * Returns: { rewrittenText: string }
 */
router.post("/rewrite", express.json({ limit: "5mb" }), (req, res) => {
  try {
    const { resumeText, jobDescriptionText } = req.body || {};
    if (typeof resumeText !== "string" || !resumeText.trim()) {
      return res.status(400).json({ error: "resumeText (string) is required." });
    }
    if (typeof jobDescriptionText !== "string" || !jobDescriptionText.trim()) {
      return res.status(400).json({ error: "jobDescriptionText (string) is required." });
    }

    const rewrittenText = rewriteResume(resumeText, jobDescriptionText);
    res.json({ rewrittenText });
  } catch (err) {
    console.error("Error in /api/rewrite:", err);
    res.status(500).json({ error: "Internal error while rewriting resume." });
  }
});

module.exports = router;
