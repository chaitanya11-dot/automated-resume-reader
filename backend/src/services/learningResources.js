const { LEARNING_RESOURCES } = require("../data/skillsData");
const { displaySkill } = require("./textUtils");

/**
 * For each missing skill, return curated links when we have them, otherwise
 * fall back to deterministic, well-known reference/search URLs. Everything
 * here is built from a static lookup table or simple string templating —
 * no AI call and no API key involved.
 */
function buildLearningResources(missingSkillsCanonical) {
  return missingSkillsCanonical.slice(0, 6).map((skill) => {
    const curated = LEARNING_RESOURCES[skill];
    const links =
      curated && curated.length > 0
        ? curated
        : [
            `https://www.freecodecamp.org/news/search/?query=${encodeURIComponent(skill)}`,
            `https://www.youtube.com/results?search_query=${encodeURIComponent(skill + " tutorial")}`,
            `https://developer.mozilla.org/en-US/search?q=${encodeURIComponent(skill)}`,
          ];
    return { skill: displaySkill(skill), links };
  });
}

module.exports = { buildLearningResources };
