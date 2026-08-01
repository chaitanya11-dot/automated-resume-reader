const { SKILLS, SKILL_ALIASES } = require("../data/skillsData");

/** Lowercase + collapse whitespace, keep punctuation for sentence-aware ops. */
function normalize(text) {
  return (text || "").replace(/\r/g, " ").replace(/\s+/g, " ").trim();
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Find which known skills appear in a block of text.
 * Matches whole words/phrases, case-insensitively, and resolves aliases
 * (e.g. "JS" -> "javascript") to a canonical skill name so the same skill
 * mentioned two different ways in JD vs resume still counts as a match.
 */
function findSkills(text) {
  const norm = normalize(text).toLowerCase();
  const found = new Set();

  // Canonical skills list. Boundary excludes letters/digits AND periods so
  // e.g. "js" doesn't false-match inside "node.js", while still allowing
  // multi-token skills like "node.js" or "c++" to match themselves.
  for (const skill of SKILLS) {
    const pattern = new RegExp(`(?<![a-z0-9.])${escapeRegExp(skill.toLowerCase())}(?![a-z0-9.])`, "i");
    if (pattern.test(norm)) {
      found.add(skill);
    }
  }

  // Aliases -> canonical
  for (const [alias, canonical] of Object.entries(SKILL_ALIASES)) {
    const pattern = new RegExp(`(?<![a-z0-9.])${escapeRegExp(alias.toLowerCase())}(?![a-z0-9.])`, "i");
    if (pattern.test(norm)) {
      found.add(canonical);
    }
  }

  return Array.from(found);
}

/** Title-case a skill for display purposes while keeping common acronyms upper-case. */
const ACRONYMS = new Set([
  "sql", "aws", "gcp", "html", "css", "api", "rest", "graphql", "ui", "ux",
  "ci/cd", "tdd", "oop", "nlp", "ai", "ml", "dl", "ccna", "ccnp", "cissp",
  "ceh", "pmp", "itil", "ocp", "cka", "csm", "psm",
]);
function displaySkill(skill) {
  if (ACRONYMS.has(skill)) return skill.toUpperCase();
  return skill
    .split(" ")
    .map((w) => (ACRONYMS.has(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

function wordCount(text) {
  const norm = normalize(text);
  if (!norm) return 0;
  return norm.split(/\s+/).filter(Boolean).length;
}

module.exports = { normalize, escapeRegExp, findSkills, displaySkill, wordCount };
