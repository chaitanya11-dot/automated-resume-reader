const { displaySkill } = require("./textUtils");

/** Heuristic "project experience" gaps inferred from top missing skills. */
function buildMissingProjects(missingSkillsCanonical) {
  return missingSkillsCanonical.slice(0, 4).map((skill) => {
    const label = displaySkill(skill);
    return `A project demonstrating hands-on ${label} experience`;
  });
}

/** Actionable, rule-based improvement suggestions. */
function buildSuggestedImprovements({ missingSkills, atsIssues, softMatchPercentage, hardMatchPercentage }) {
  const suggestions = [];

  if (missingSkills.length > 0) {
    const top = missingSkills.slice(0, 5).map(displaySkill).join(", ");
    suggestions.push(`Add or highlight experience with: ${top} — these are required by the job description but weren't found in the resume.`);
  }

  if (hardMatchPercentage < 60) {
    suggestions.push("Mirror more of the job description's exact terminology (tools, technologies, job titles) so keyword-based screening picks up the match.");
  }

  if (softMatchPercentage < 50) {
    suggestions.push("Expand on responsibilities and impact in past roles to better align the overall experience narrative with this job's focus.");
  }

  suggestions.push("Quantify achievements with concrete numbers (e.g., 'reduced load time by 30%') to strengthen impact statements.");

  const meaningfulAtsIssues = atsIssues.filter((i) => !i.startsWith("No major"));
  if (meaningfulAtsIssues.length > 0) {
    suggestions.push("Fix ATS formatting issues flagged in the ATS analysis section to ensure the resume parses cleanly.");
  }

  return suggestions;
}

module.exports = { buildMissingProjects, buildSuggestedImprovements };
