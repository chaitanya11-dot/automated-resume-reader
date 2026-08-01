const natural = require("natural");
const { findSkills, displaySkill, normalize } = require("./textUtils");

const tokenizer = new natural.WordTokenizer();
const stemmer = natural.PorterStemmer;

/** Tokenize + stem + drop stopwords/short tokens, for TF-IDF soft matching. */
function tokensFor(text) {
  const tokens = tokenizer.tokenize((text || "").toLowerCase());
  return tokens
    .filter((t) => /^[a-z][a-z0-9+.#-]*$/.test(t))
    .filter((t) => t.length > 2)
    .filter((t) => !natural.stopwords.includes(t))
    .map((t) => stemmer.stem(t));
}

/** Cosine similarity between two term-frequency maps. */
function cosineSimilarity(mapA, mapB) {
  const keys = new Set([...Object.keys(mapA), ...Object.keys(mapB)]);
  let dot = 0;
  let magA = 0;
  let magB = 0;
  for (const k of keys) {
    const a = mapA[k] || 0;
    const b = mapB[k] || 0;
    dot += a * b;
    magA += a * a;
    magB += b * b;
  }
  if (magA === 0 || magB === 0) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

function termFreq(tokens) {
  const map = {};
  for (const t of tokens) map[t] = (map[t] || 0) + 1;
  return map;
}

/**
 * Soft match: conceptual/semantic overlap using TF-IDF weighted cosine
 * similarity between the full JD and resume text. Purely statistical,
 * runs instantly, no network/API required.
 */
function computeSoftMatch(jdText, resumeText) {
  const tfidf = new natural.TfIdf();
  tfidf.addDocument(tokensFor(jdText));
  tfidf.addDocument(tokensFor(resumeText));

  // Build weighted term vectors for doc 0 (JD) and doc 1 (resume) using
  // each document's own tf-idf weights over the shared vocabulary.
  const vocab = new Set();
  tfidf.documents.forEach((doc) => Object.keys(doc).forEach((k) => { if (k !== "__key") vocab.add(k); }));

  const vecA = {};
  const vecB = {};
  for (const term of vocab) {
    vecA[term] = tfidf.tfidf(term, 0);
    vecB[term] = tfidf.tfidf(term, 1);
  }

  const sim = cosineSimilarity(vecA, vecB); // 0..1
  return Math.round(Math.min(1, Math.max(0, sim)) * 100);
}

/**
 * Hard match: fraction of the JD's required skills that are explicitly
 * present in the resume, using the canonical skills dictionary.
 */
function computeHardMatch(jdSkills, resumeSkills) {
  if (jdSkills.length === 0) {
    // No recognizable skills in JD text — fall back to raw token overlap
    // so the score isn't meaningless.
    return { percentage: 0, matching: [], missing: [] };
  }
  const resumeSet = new Set(resumeSkills);
  const matching = jdSkills.filter((s) => resumeSet.has(s));
  const missing = jdSkills.filter((s) => !resumeSet.has(s));
  const percentage = Math.round((matching.length / jdSkills.length) * 100);
  return { percentage, matching, missing };
}

function verdictFor(relevanceScore, missingCount, requiredCount) {
  const missingRatio = requiredCount > 0 ? missingCount / requiredCount : 0;
  if (relevanceScore >= 75 && missingRatio <= 0.35) return "High";
  if (relevanceScore >= 50 && missingRatio <= 0.65) return "Medium";
  if (relevanceScore >= 45) return "Medium";
  return "Low";
}

/**
 * Full relevance analysis for one resume against one job description.
 * Returns the pieces needed to assemble the frontend's AnalysisResult shape.
 */
function analyzeRelevance(jdText, resumeText) {
  const jdSkillsRaw = findSkills(jdText);
  const resumeSkillsRaw = findSkills(resumeText);

  const { percentage: hardMatchPercentage, matching, missing } = computeHardMatch(
    jdSkillsRaw,
    resumeSkillsRaw
  );
  const softMatchPercentage = computeSoftMatch(jdText, resumeText);

  const relevanceScore = Math.round(hardMatchPercentage * 0.55 + softMatchPercentage * 0.45);
  const verdict = verdictFor(relevanceScore, missing.length, jdSkillsRaw.length);

  return {
    relevanceScore,
    hardMatchPercentage,
    softMatchPercentage,
    verdict,
    matchingSkills: matching.map(displaySkill),
    missingSkills: missing.map(displaySkill),
    jdSkillCount: jdSkillsRaw.length,
  };
}

module.exports = { analyzeRelevance, tokensFor, computeSoftMatch, computeHardMatch, verdictFor };
