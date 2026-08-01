const { analyzeRelevance } = require("./matcher");
const { analyzeAts } = require("./atsAnalyzer");
const { missingCertifications } = require("./certifications");
const { buildLearningResources } = require("./learningResources");
const { buildMissingProjects, buildSuggestedImprovements } = require("./suggestions");
const { findSkills } = require("./textUtils");

function buildSummary({ verdict, relevanceScore, matchingSkills, missingSkills }) {
  const topMatches = matchingSkills.slice(0, 3).join(", ") || "few overlapping skills";
  const topMissing = missingSkills.slice(0, 3).join(", ");
  if (verdict === "High") {
    return `Strong candidate with a ${relevanceScore}% relevance score, showing solid alignment in ${topMatches}.`;
  }
  if (verdict === "Medium") {
    return `Moderate fit at ${relevanceScore}% relevance — good overlap in ${topMatches}${topMissing ? `, but missing ${topMissing}` : ""}.`;
  }
  return `Limited fit at ${relevanceScore}% relevance${topMissing ? `, primarily due to missing ${topMissing}` : ""}.`;
}

/**
 * Analyze a single resume against a single job description.
 * Pure computation — no network calls, no API keys.
 */
function analyzeOne(jdText, resumeText) {
  const relevance = analyzeRelevance(jdText, resumeText);
  const ats = analyzeAts(resumeText);
  const missingCerts = missingCertifications(jdText, resumeText);
  const missingSkillsCanonical = findSkills(jdText).filter(
    (s) => !new Set(findSkills(resumeText)).has(s)
  );
  const missingProjects = buildMissingProjects(missingSkillsCanonical);
  const suggestedImprovements = buildSuggestedImprovements({
    missingSkills: relevance.missingSkills,
    atsIssues: ats.issues,
    softMatchPercentage: relevance.softMatchPercentage,
    hardMatchPercentage: relevance.hardMatchPercentage,
  });
  const suggestedLearningResources = buildLearningResources(missingSkillsCanonical);

  const summary = buildSummary(relevance);

  return {
    relevanceScore: relevance.relevanceScore,
    hardMatchPercentage: relevance.hardMatchPercentage,
    softMatchPercentage: relevance.softMatchPercentage,
    verdict: relevance.verdict,
    matchingSkills: relevance.matchingSkills,
    missingSkills: relevance.missingSkills,
    missingCertifications: missingCerts,
    missingProjects,
    suggestedImprovements,
    summary,
    atsAnalysis: { score: ats.score, issues: ats.issues },
    suggestedLearningResources,
  };
}

/** Batch analyze many resumes against one JD, preserving input order. */
function analyzeBatch(jdText, resumes) {
  return resumes.map(({ fileName, text }) => ({
    fileName,
    analysis: analyzeOne(jdText, text),
  }));
}

module.exports = { analyzeOne, analyzeBatch };
