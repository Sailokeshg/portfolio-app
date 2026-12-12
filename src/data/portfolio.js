export const personalInfo = {
  name: "Sai Lokesh Reddy Gayam",
  initials: "SL",
  role: "Software Engineer, AI · Agadia Systems · New York",
  email: "sailokeshreddyg@gmail.com",
  phone: "(925) 501-6535",
  phoneHref: "tel:+19255016535",
  linkedin: "https://linkedin.com/in/sailokeshg",
  github: "https://github.com/sailokeshg",
  location: "New York, NY",
  resumeUrl: "/Sai_Lokesh_Reddy.pdf",
};

export const heroStats = [
  { value: "7", label: "engineers I lead" },
  { value: "210K+", label: "documents searched" },
  { value: "7,500+", label: "change requests covered" },
  { value: "4+ yrs", label: "shipping software" },
];

// 01 · Agadia Systems. Internal platform, so it is shown in numbers.
export const work = {
  speed: [
    {
      label: "Typical search",
      before: "11.7 s",
      after: "0.6 s",
      // Width of the "after" bar relative to the "before" bar.
      afterWidth: "5.1%",
    },
    {
      label: "Slowest searches",
      before: "99–158 s",
      after: "~3 ms",
      afterWidth: "4px",
    },
  ],
  speedNote: "92.6% correct results held across 1.1M+ document pieces.",
  retrieval: [
    { value: "+35%", label: "retrieval precision" },
    { value: "−50%", label: "wrong or made-up answers" },
  ],
  evaluation: {
    value: "6,397",
    text: "real user questions replayed through old and new versions before any change ships.",
  },
  improvements: [
    {
      label: "Readable PDF text",
      value: "96%",
      from: "57.9%",
      after: 96,
      before: 57.9,
      note: "Scanned pages now 98–100% readable. Answers cite page numbers.",
    },
    {
      label: "Correct citations",
      value: "93%",
      from: "81%",
      after: 93,
      before: 81,
      note: "I also own sign-in, permissions and the audit trail.",
    },
  ],
  requirements: {
    label: "Requirements doc from a Jira ticket",
    value: "< 20 min",
    was: "5 business days",
    note: "Reads the request and its attachments, keeps earlier versions.",
  },
  deepAnalysis: {
    value: "620 documents read in 139 s",
    text: "A deep-analysis agent for questions that span hundreds of documents. Runs in the background, can pause and resume, checked against a 43-case test set.",
  },
};

// 02 · DevTeam AI, open source.
export const devteam = {
  githubUrl: "https://github.com/Sailokeshg/DevTeam_AI",
  runsUrl: "https://github.com/Sailokeshg/DevTeam_AI/tree/main/docs/example-runs",
  // Bottom of the stack first; the last one is the highlighted Reviewer.
  agents: [
    { name: "Planner", does: "turns the request into typed tasks" },
    { name: "Architect", does: "names the files, risks and test strategy" },
    { name: "Coder", does: "proposes a patch, never a raw shell command" },
    { name: "Tester", does: "adds pytest coverage" },
    { name: "Quality gates", does: "pytest, Ruff, mypy and Bandit in a Docker sandbox" },
    { name: "Reviewer", does: "approves, or routes it back" },
  ],
  routes: [
    "tests fail → Tester",
    "code or security fails → Coder",
    "max iterations → stop",
  ],
  stats: [
    { value: "92", label: "tests in CI, no model needed", accent: true },
    { value: "0", label: "network access in the sandbox" },
    { value: "5", label: "tools the agents may run" },
    { value: "4 / 4", label: "demo tasks pass every gate" },
  ],
  runFile: "docs/example-runs/fix-failing-test.json",
  scoreboard: [
    { task: "Add health endpoint", iterations: 1, tests: 1 },
    { task: "Add input validation", iterations: 2, tests: 2 },
    { task: "Add JWT auth skeleton", iterations: 2, tests: 2 },
    { task: "Fix failing test", iterations: 1, tests: 1 },
  ],
};

export const experience = [
  {
    year: "2026",
    until: "now",
    company: "Agadia Systems",
    role: "Software Engineer – AI · New York",
    summary:
      "Lead 7 engineers, 4 direct reports, on an AI documentation platform for healthcare prior-authorization teams.",
    highlights: ["20× faster search", "+35% precision"],
    current: true,
  },
  {
    year: "2024",
    until: "2025",
    company: "WashMetrix",
    role: "Software Engineer 2 · San Francisco",
    summary:
      "An onboarding bot on the OpenAI API, a React analytics platform with live dashboards, FastAPI services and POS data pipelines.",
    highlights: ["~70% of questions automated", "−40% onboarding time"],
  },
  {
    year: "2021",
    until: "2023",
    company: "Zemoso Technologies",
    role: "Software Engineer 1 · Hyderabad",
    summary:
      "Event-driven S3 and QuickBooks integrations, React state management, and AWS deployments on Docker and Kubernetes.",
    highlights: ["30% traffic spikes absorbed", "−15% cloud cost"],
  },
];

// 04 · Projects and research.
export const more = [
  {
    kicker: "Project · 2025",
    title: "Customer Feedback Intelligence Platform",
    text: "Ask questions of customer feedback in plain English. Cut manual analysis time by 50%.",
    stack: "LangChain · Chroma · FastAPI · Redis · React",
  },
  {
    kicker: "Project · personal",
    title: "LaTeX Résumé Tailor",
    text: "Tailors a résumé to a job by editing the .tex source directly, with a live PDF preview.",
    links: [
      { label: "Source on GitHub", href: "https://github.com/Sailokeshg/resume-tailor-ai" },
    ],
  },
  {
    kicker: "Lead author · Springer CCIS 2025",
    title: "VR training for nursing students",
    text: "A Unity app for Meta Quest 2: students stand inside 360° captures of a simulation lab and find 10 hidden safety hazards.",
    links: [
      { label: "Read paper", href: "https://doi.org/10.1007/978-3-031-85923-6_18" },
      { label: "Watch the talk", href: "https://youtu.be/WoDhRUDPcMQ" },
    ],
  },
  {
    kicker: "Co-author · CATA 2026",
    title: "The pilot study: 14 students, 4.64 / 5",
    text: "Every student found at least 3 of 5 hazards, and they rated wanting more VR training 4.64 out of 5.",
    links: [
      { label: "Read paper", href: "https://doi.org/10.1007/978-3-032-29003-8_7" },
    ],
  },
];

export const peerReview = {
  value: "30+ peer reviews",
  text: "Manuscripts and proposals on LLMs in healthcare, retrieval and AI in medical education, for JMIR journals, IEEE Access, AAMC Learn Serve Lead 2027, ASPPH 2027 and the AAAI SAFE 2027 workshop. Author of 3 peer-reviewed papers on VR in nursing education.",
  links: [
    { label: "Google Scholar", href: "https://scholar.google.com/citations?user=Koy-9hAAAAAJ" },
    { label: "ORCID", href: "https://orcid.org/0009-0009-7318-6014" },
  ],
};

export const credentials = [
  "M.S. Computer Science · CSU East Bay · 2025",
  "B.Tech Computer Science · CMR Institute of Technology · 2022",
  "Oracle OCI 2025 Generative AI Professional",
];
