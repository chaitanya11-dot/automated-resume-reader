const { findSkills, displaySkill, normalize } = require("./textUtils");

/**
 * Produces a tailored version of the resume text without any AI model:
 * it keeps 100% of the candidate's original content (never invents
 * experience) and only (a) adds a "Tailored Highlights" section pulling
 * out the resume's own sentences that already match the JD's key skills,
 * and (b) appends a keyword checklist of JD skills still missing, so the
 * candidate knows exactly what to add themselves.
 */
function rewriteResume(resumeText, jobDescriptionText) {
  const jdSkills = findSkills(jobDescriptionText);
  const resumeSkills = new Set(findSkills(resumeText));
  const matching = jdSkills.filter((s) => resumeSkills.has(s));
  const missing = jdSkills.filter((s) => !resumeSkills.has(s));

  const sentences = normalize(resumeText)
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 15);

  const highlightSentences = sentences.filter((sentence) => {
    const lower = sentence.toLowerCase();
    return matching.some((skill) => lower.includes(skill.toLowerCase()));
  });

  const highlightsBlock =
    highlightSentences.length > 0
      ? highlightSentences.slice(0, 8).map((s) => `• ${s}`).join("\n")
      : "• No direct sentence-level matches found — consider rewording relevant bullet points to explicitly mention the skills below.";

  const missingBlock =
    missing.length > 0
      ? missing.slice(0, 10).map((s) => `- ${displaySkill(s)}`).join("\n")
      : "- None — the resume already mentions every skill detected in the job description.";

  return [
    "TAILORED RESUME (rule-based, generated locally — no content invented)",
    "=".repeat(60),
    "",
    "This tool never fabricates experience. Below, your own resume content",
    "is reorganized to foreground what already matches this job, followed",
    "by a checklist of JD keywords you may want to add yourself if true.",
    "",
    "--- ORIGINAL RESUME (unchanged) ---",
    resumeText.trim(),
    "",
    "--- TAILORED HIGHLIGHTS (existing sentences that match the JD) ---",
    highlightsBlock,
    "",
    "--- KEYWORDS FROM THE JOB DESCRIPTION NOT FOUND IN YOUR RESUME ---",
    missingBlock,
    "",
    "Tip: only add a keyword above if it genuinely reflects your experience.",
  ].join("\n");
}

module.exports = { rewriteResume };
