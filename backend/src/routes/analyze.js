const express = require("express");
const multer = require("multer");
const { analyzeBatch } = require("../services/analyzeService");
const { extractTextFromBuffer } = require("../services/textExtractor");

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 50 }, // 10MB/file, up to 50 resumes
});

/**
 * POST /api/analyze  (application/json)
 * Body: { jobDescription: string, resumes: [{ fileName: string, text: string }] }
 * This is the primary path used by the frontend, which already extracts
 * text client-side via pdf.js — no server-side file parsing needed.
 */
router.post("/analyze", express.json({ limit: "15mb" }), async (req, res) => {
  try {
    const { jobDescription, resumes } = req.body || {};

    if (typeof jobDescription !== "string" || !jobDescription.trim()) {
      return res.status(400).json({ error: "jobDescription (string) is required." });
    }
    if (!Array.isArray(resumes) || resumes.length === 0) {
      return res.status(400).json({ error: "resumes must be a non-empty array of { fileName, text }." });
    }
    for (const r of resumes) {
      if (typeof r.text !== "string" || !r.text.trim()) {
        return res.status(400).json({ error: `Resume "${r.fileName || "unknown"}" has no extractable text.` });
      }
    }

    const results = analyzeBatch(jobDescription, resumes);
    res.json(results);
  } catch (err) {
    console.error("Error in /api/analyze:", err);
    res.status(500).json({ error: "Internal error while analyzing resumes." });
  }
});

/**
 * POST /api/analyze/upload  (multipart/form-data)
 * Fields: jobDescriptionText (string, optional) OR jobDescriptionFile (file)
 *         resumes (files, one or more)
 * Alternative path if you'd rather send raw files straight to the backend
 * (e.g. from a non-browser client) — text extraction happens here instead.
 */
router.post(
  "/analyze/upload",
  upload.fields([
    { name: "jobDescriptionFile", maxCount: 1 },
    { name: "resumes", maxCount: 50 },
  ]),
  async (req, res) => {
    try {
      const jobDescriptionText = req.body?.jobDescriptionText;
      const jdFile = req.files?.jobDescriptionFile?.[0];
      const resumeFiles = req.files?.resumes || [];

      if (!jobDescriptionText && !jdFile) {
        return res.status(400).json({ error: "Provide jobDescriptionText or jobDescriptionFile." });
      }
      if (resumeFiles.length === 0) {
        return res.status(400).json({ error: "At least one resume file is required." });
      }

      const jdText = jdFile
        ? await extractTextFromBuffer(jdFile.buffer, jdFile.mimetype, jdFile.originalname)
        : jobDescriptionText;

      const resumes = await Promise.all(
        resumeFiles.map(async (f) => ({
          fileName: f.originalname,
          text: await extractTextFromBuffer(f.buffer, f.mimetype, f.originalname),
        }))
      );

      const results = analyzeBatch(jdText, resumes);
      res.json(results);
    } catch (err) {
      console.error("Error in /api/analyze/upload:", err);
      res.status(500).json({ error: "Internal error while analyzing uploaded files." });
    }
  }
);

module.exports = router;
