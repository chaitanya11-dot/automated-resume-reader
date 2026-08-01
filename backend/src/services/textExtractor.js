const pdfParse = require("pdf-parse");

/**
 * Extract plain text from an uploaded file buffer.
 * Supports PDF (via pdf-parse, fully local) and plain text files.
 */
async function extractTextFromBuffer(buffer, mimetype, originalname) {
  const isPdf = mimetype === "application/pdf" || /\.pdf$/i.test(originalname || "");
  if (isPdf) {
    const data = await pdfParse(buffer);
    return data.text || "";
  }
  // Treat everything else as UTF-8 text (.txt, .md, etc.)
  return buffer.toString("utf-8");
}

module.exports = { extractTextFromBuffer };
