const { normalize, wordCount } = require("./textUtils");

const STANDARD_HEADINGS = [
  { key: "experience", patterns: [/work experience/i, /professional experience/i, /\bexperience\b/i, /employment history/i] },
  { key: "education", patterns: [/\beducation\b/i, /academic background/i] },
  { key: "skills", patterns: [/\bskills\b/i, /technical skills/i, /core competencies/i] },
];

const EMAIL_RE = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
const PHONE_RE = /(\+?\d{1,3}[\s-]?)?\(?\d{2,4}\)?[\s-]?\d{3,4}[\s-]?\d{3,4}/;

/**
 * Heuristic ATS-compatibility scoring, working only from the extracted
 * resume text (no external service required). Starts at 100 and deducts
 * points for issues commonly known to trip up ATS parsers.
 */
function analyzeAts(resumeText) {
  const text = normalize(resumeText);
  let score = 100;
  const issues = [];

  // Standard section headings
  for (const heading of STANDARD_HEADINGS) {
    const present = heading.patterns.some((p) => p.test(text));
    if (!present) {
      score -= 15;
      issues.push(`Missing a clearly labeled "${heading.key}" section heading, which ATS parsers rely on.`);
    }
  }

  // Contact info
  if (!EMAIL_RE.test(text)) {
    score -= 10;
    issues.push("No email address detected — ATS and recruiters may be unable to find your contact details.");
  }
  if (!PHONE_RE.test(text)) {
    score -= 5;
    issues.push("No phone number detected in a standard format.");
  }

  // Length checks
  const words = wordCount(text);
  if (words < 150) {
    score -= 15;
    issues.push("Resume content looks very short — this can happen when text is trapped inside images, graphics, or non-standard text boxes that ATS cannot read.");
  } else if (words > 1200) {
    score -= 5;
    issues.push("Resume content is unusually long; consider trimming to 1-2 pages for better ATS and recruiter readability.");
  }

  // Unusual / non-standard characters (icons, bullets copied from design tools, etc.)

  const nonStandardChars = text.match(/[^\x00-\x7F]/g) || [];
  if (nonStandardChars.length > 15) {
    score -= 10;
    issues.push("Contains a high number of special/non-standard characters or symbols, which some ATS engines fail to parse correctly.");
  }

  // Signs of multi-column / table layout: many isolated single-line
  // fragments or repeated large gaps of whitespace once extracted as text.
  const suspiciousGaps = (resumeText.match(/ {4,}/g) || []).length;
  if (suspiciousGaps > 10) {
    score -= 20;
    issues.push("Text extraction suggests the resume may use columns or tables, which can scramble the reading order in many ATS.");
  }

  // Bullet usage (a mild positive signal; absence isn't heavily penalized)
  const hasBullets = /[•▪●\-*]\s+\S/.test(resumeText);
  if (!hasBullets && words > 200) {
    score -= 5;
    issues.push("No bullet points detected — dense paragraphs are harder for both ATS and recruiters to scan quickly.");
  }

  score = Math.max(0, Math.min(100, Math.round(score)));
  if (issues.length === 0) {
    issues.push("No major ATS compatibility issues detected.");
  }

  return { score, issues };
}

module.exports = { analyzeAts };
