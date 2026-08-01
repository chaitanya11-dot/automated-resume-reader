const { CERTIFICATIONS } = require("../data/skillsData");
const { normalize } = require("./textUtils");

function findCertifications(text) {
  const norm = normalize(text).toLowerCase();
  const found = new Set();
  for (const cert of CERTIFICATIONS) {
    const pattern = new RegExp(cert, "i");
    if (pattern.test(norm)) {
      // Use a cleaned display label (strip regex escapes like \+)
      found.add(cert.replace(/\\\+/g, "+").replace(/\\/g, ""));
    }
  }
  return Array.from(found);
}

/** Certifications mentioned in the JD but not found anywhere in the resume. */
function missingCertifications(jdText, resumeText) {
  const jdCerts = findCertifications(jdText);
  const resumeCerts = new Set(findCertifications(resumeText));
  return jdCerts
    .filter((c) => !resumeCerts.has(c))
    .map((c) => c.replace(/\b\w/g, (ch) => ch.toUpperCase()));
}

module.exports = { findCertifications, missingCertifications };
