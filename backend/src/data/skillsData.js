/**
 * Static knowledge base used for fully offline, key-free resume analysis.
 * Everything here is a plain data lookup — no network calls, no AI API.
 */

// A broad list of common technical + professional skills. Matching is
// case-insensitive and word-boundary aware (see textUtils.findSkills).
const SKILLS = [
  // Languages
  "javascript", "typescript", "python", "java", "c++", "c#", "c", "go", "golang",
  "rust", "kotlin", "swift", "php", "ruby", "scala", "r", "matlab", "perl", "dart",
  "sql", "html", "css", "sass", "less", "bash", "shell scripting", "powershell",

  // Frontend
  "react", "react.js", "redux", "next.js", "vue", "vue.js", "angular", "svelte",
  "tailwind", "tailwind css", "bootstrap", "jquery", "webpack", "vite", "babel",
  "material ui", "chart.js", "d3.js", "three.js",

  // Backend / frameworks
  "node.js", "express", "express.js", "django", "flask", "fastapi",
  "spring", "spring boot", "asp.net", ".net", ".net core", "laravel", "rails",
  "ruby on rails", "graphql", "rest api", "restful api", "grpc", "microservices",
  "websockets",

  // Databases
  "mysql", "postgresql", "postgres", "mongodb", "sqlite", "redis", "oracle",
  "cassandra", "dynamodb", "firebase", "elasticsearch", "mariadb", "supabase",

  // Cloud / DevOps
  "aws", "amazon web services", "azure", "gcp", "google cloud", "docker",
  "kubernetes", "terraform", "ansible", "jenkins", "ci/cd", "github actions",
  "gitlab ci", "cloudformation", "nginx", "linux", "unix", "serverless",
  "lambda", "ec2", "s3", "cloudfront", "load balancing",

  // Data / AI / ML
  "machine learning", "deep learning", "artificial intelligence", "nlp",
  "natural language processing", "computer vision", "data science",
  "data analysis", "data engineering", "data visualization", "pandas", "numpy",
  "scikit-learn", "tensorflow", "pytorch", "keras", "opencv", "tableau",
  "power bi", "excel", "spark", "hadoop", "etl", "big data", "airflow",
  "statistics", "predictive modeling", "a/b testing",

  // Mobile
  "android", "ios", "react native", "flutter", "swiftui", "xamarin",

  // Tools / practices
  "git", "github", "gitlab", "bitbucket", "jira", "confluence", "agile",
  "scrum", "kanban", "figma", "adobe xd", "sketch", "postman", "unit testing",
  "test driven development", "tdd", "debugging", "api design", "oop",
  "object oriented programming", "design patterns", "system design",
  "data structures", "algorithms",

  // Security
  "cybersecurity", "penetration testing", "network security", "oauth",
  "authentication", "encryption", "owasp",

  // Soft / business skills
  "leadership", "communication", "teamwork", "problem solving", "project management",
  "time management", "critical thinking", "stakeholder management",
  "cross-functional collaboration", "mentoring", "public speaking",
  "negotiation", "customer service", "product management",
];

// Skill synonym normalisation so "JS" / "Node" / "ReactJS" etc. all resolve
// to one canonical skill name before comparison.
const SKILL_ALIASES = {
  "js": "javascript",
  "ts": "typescript",
  "reactjs": "react.js",
  "react js": "react.js",
  "nodejs": "node.js",
  "node js": "node.js",
  "vuejs": "vue.js",
  "expressjs": "express.js",
  "postgres sql": "postgresql",
  "amazon web services": "aws",
  "google cloud platform": "gcp",
  "ml": "machine learning",
  "ai": "artificial intelligence",
  "dl": "deep learning",
  "k8s": "kubernetes",
  "rest": "rest api",
  "oop": "object oriented programming",
  "ui/ux": "ui ux design",
  "ux/ui": "ui ux design",
};

// Known certification names/patterns. Each entry is matched against text
// with a case-insensitive substring/regex search.
const CERTIFICATIONS = [
  "pmp", "project management professional",
  "aws certified", "aws solutions architect", "aws developer associate",
  "azure fundamentals", "azure administrator", "microsoft certified",
  "google cloud certified", "gcp certified",
  "ccna", "ccnp", "cisco certified",
  "comptia security\\+", "comptia a\\+", "comptia network\\+",
  "cissp", "ceh", "certified ethical hacker",
  "scrum master", "csm", "psm",
  "six sigma", "itil",
  "oracle certified", "ocp",
  "certified kubernetes administrator", "cka",
  "salesforce certified",
  "google analytics certified", "google ads certified",
  "tableau certified",
];

// Curated fallback learning resources per skill. For any skill without a
// curated entry, generic (still deterministic, non-AI) search links are
// generated at request time — see learningResources.js.
const LEARNING_RESOURCES = {
  "javascript": [
    "https://javascript.info/",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  ],
  "typescript": [
    "https://www.typescriptlang.org/docs/",
    "https://www.freecodecamp.org/news/learn-typescript-beginners-guide/",
  ],
  "python": [
    "https://docs.python.org/3/tutorial/",
    "https://www.freecodecamp.org/learn/scientific-computing-with-python/",
  ],
  "react.js": [
    "https://react.dev/learn",
    "https://www.freecodecamp.org/news/tag/react/",
  ],
  "node.js": [
    "https://nodejs.org/en/learn",
    "https://www.freecodecamp.org/news/tag/node-js/",
  ],
  "sql": [
    "https://www.w3schools.com/sql/",
    "https://mode.com/sql-tutorial/",
  ],
  "aws": [
    "https://aws.amazon.com/getting-started/",
    "https://www.freecodecamp.org/news/tag/aws/",
  ],
  "docker": [
    "https://docs.docker.com/get-started/",
  ],
  "kubernetes": [
    "https://kubernetes.io/docs/tutorials/",
  ],
  "machine learning": [
    "https://www.coursera.org/learn/machine-learning",
    "https://developers.google.com/machine-learning/crash-course",
  ],
  "data analysis": [
    "https://www.coursera.org/professional-certificates/google-data-analytics",
  ],
  "git": [
    "https://git-scm.com/doc",
    "https://learngitbranching.js.org/",
  ],
  "system design": [
    "https://github.com/donnemartin/system-design-primer",
  ],
};

module.exports = {
  SKILLS,
  SKILL_ALIASES,
  CERTIFICATIONS,
  LEARNING_RESOURCES,
};
