// Single source of truth for all portfolio content. Edit here, not in components.

export type Ink = "coral" | "cover" | "green" | "violet";

export const profile = {
  surname: "Kulshrestha",
  givenNames: "Abhima",
  profession: "AI engineer and developer",
  speciality: "GenAI, RAG and machine learning",
  nationality: "Indian",
  base: "Bengaluru, India",
  passportNo: "AK2004VIT",
  photo: "/profile.jpg",
  // Inside cover: who I am as a developer and AI engineer.
  bio: [
    "The bearer is an AI engineer and full-stack developer who takes models from the first notebook to a production API that people actually use.",
    "Builds GenAI agents and RAG chatbots with guardrails, computer-vision pipelines that watch hours of video, and React dashboards on live WebSocket feeds.",
    "Fluent in Python, TypeScript and SQL. At home across PyTorch, LangChain, FastAPI, Next.js, Docker and AWS.",
  ],
  links: {
    email: "abhimakulshrestha2004@gmail.com",
    linkedin: "https://linkedin.com/in/abhimakulshrestha",
    github: "https://github.com/abhimakulshrestha",
  },
};

export type Visa = {
  company: string;
  role: string;
  promotedFrom?: string;
  city: string;
  from: string;
  to: string;
  ink: Ink;
  points: string[];
};

export const visas: Visa[] = [
  {
    company: "OFI Services",
    role: "Junior Data Scientist",
    city: "Bengaluru",
    from: "Jun 2026",
    to: "Present",
    ink: "cover",
    points: [
      "Built a GenAI agent converting dashboards and KPIs across ARIS, Power BI and Celonis, cutting client conversion time by 30%.",
      "Built reusable RAG and vector retrieval for context-aware KPI mapping between BI and process-mining platforms.",
      "Shipped a multi-domain RAG chatbot for e-commerce, ITSM and production planning with semantic caching and guardrails.",
      "Found workforce absence drivers with EDA and hypothesis testing, supporting a 3% drop in absenteeism.",
    ],
  },
  {
    company: "Manya Fintech",
    role: "Machine Learning Engineer",
    promotedFrom: "Promoted from SWE & ML Intern",
    city: "Mumbai",
    from: "Jan 2026",
    to: "Jun 2026",
    ink: "coral",
    points: [
      "Built a FastAPI sports-video pipeline (Celery, Redis, Gemini, OpenCV) for cricket and pickleball highlights at 88% accuracy.",
      "Fused scorecards, shot cues and replay detection to verify boundaries and pick best-shot clips.",
      "Parallel inference, checkpoint recovery and FFmpeg highlights: 60% fewer reruns, 35% faster, 70% less manual editing.",
      "Trained OpenWakeWord voice models with MLflow; built React dashboards on sub-200 ms WebSocket feeds.",
    ],
  },
  {
    company: "SignSetu",
    role: "Full Stack Development Intern",
    city: "Hyderabad",
    from: "Oct 2025",
    to: "Nov 2025",
    ink: "green",
    points: [
      "Built 5+ accessible React and Node.js modules for 200+ Deaf-education learners, lifting task completion by 30%.",
      "Cut the release cycle from 2 weeks to 4 days with Agile sprints and CI/CD.",
    ],
  },
  {
    company: "AICTE – IBM SkillsBuild",
    role: "AI Intern",
    city: "Remote",
    from: "Jun 2023",
    to: "Jul 2023",
    ink: "violet",
    points: [
      "Built a mental-health fitness tracker with linear regression on 10 features.",
      "Raised R² by 15% with feature engineering and GridSearchCV; 82% stress-prediction accuracy.",
    ],
  },
];

export const numbers = {
  hero: { value: "1,000+", label: "people consulted an AI doctor on MediVox" },
  second: { value: "88%", label: "accuracy spotting cricket and pickleball highlights" },
  list: [
    { value: "30%", label: "faster KPI conversion", tag: "GenAI agent", tone: "bg-coral" },
    { value: "60%", label: "fewer pipeline reruns", tag: "Video ML", tone: "bg-sun" },
    { value: "80%", label: "less documentation time", tag: "MediVox", tone: "bg-mint" },
    { value: "35K+", label: "Olympic athletes analysed", tag: "Analytics", tone: "bg-sky" },
  ],
};

export type StampGroup = {
  title: string;
  shape: "circle" | "rect" | "oval" | "ticket";
  ink: Ink;
  items: string[];
};

export const stamps: StampGroup[] = [
  {
    title: "GenAI & LLMs",
    shape: "rect",
    ink: "violet",
    items: ["LLMs", "RAG", "Agentic AI", "LangChain", "OpenAI API", "Gemini", "Embeddings", "Vector DBs", "Semantic caching", "Guardrails", "Prompt engineering", "Function calling"],
  },
  {
    title: "ML & Analytics",
    shape: "oval",
    ink: "coral",
    items: ["PyTorch", "TensorFlow", "Scikit-learn", "Pandas", "NumPy", "OpenCV", "EDA", "Feature engineering", "Hypothesis testing"],
  },
  {
    title: "Languages",
    shape: "ticket",
    ink: "cover",
    items: ["Python", "SQL", "TypeScript", "JavaScript", "Java", "C/C++"],
  },
  {
    title: "Backend & Frontend",
    shape: "ticket",
    ink: "green",
    items: ["FastAPI", "Flask", "Node.js", "Express", "React", "Next.js", "REST", "WebSockets", "SSE", "Celery"],
  },
  {
    title: "Data & Platforms",
    shape: "rect",
    ink: "cover",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "SQLAlchemy", "Celonis", "ARIS", "Power BI", "Tableau"],
  },
  {
    title: "Cloud & DevOps",
    shape: "circle",
    ink: "coral",
    items: ["Docker", "Kubernetes", "AWS", "MLflow", "CI/CD", "Git"],
  },
];

// Journey stops in chronological order. lat/lng used to plot on the chart.
export const journey = [
  { city: "Jaipur", code: "JAI", note: "School", year: "2019", lat: 26.91, lng: 75.79 },
  { city: "Sehore", code: "BHO", note: "VIT Bhopal", year: "2022", lat: 23.2, lng: 77.08 },
  { city: "Hyderabad", code: "HYD", note: "SignSetu", year: "2025", lat: 17.39, lng: 78.49 },
  { city: "Mumbai", code: "BOM", note: "Manya Fintech", year: "2026", lat: 19.08, lng: 72.88 },
  { city: "Bengaluru", code: "BLR", note: "OFI Services", year: "Now", lat: 12.97, lng: 77.59 },
];

export type Project = {
  name: string;
  code: string;
  stack: string[];
  blurb: string;
  metric: { value: string; label: string };
  href?: string;
};

export const projects: Project[] = [
  {
    name: "MediVox",
    code: "MDX 026",
    stack: ["Next.js", "TypeScript", "OpenAI API", "VapiAI", "PostgreSQL", "Clerk"],
    blurb: "Voice-based AI medical consultations with 10+ doctor personas, 95% consultation accuracy and automated reports.",
    metric: { value: "80%", label: "less documentation time" },
    href: "https://github.com/abhimakulshrestha",
  },
  {
    name: "Olympic Analysis",
    code: "OLY 120",
    stack: ["Python", "Pandas", "Streamlit", "Plotly"],
    blurb: "Interactive analytics over 120 years of Olympic data, with 10+ filters and medal and country views.",
    metric: { value: "60%", label: "faster insight retrieval" },
    href: "https://github.com/abhimakulshrestha",
  },
];

export const education = [
  {
    school: "VIT Bhopal",
    detail: "B.Tech, Computer Science and Engineering",
    score: "CGPA 8.52",
    years: "2022 – 2026",
  },
  {
    school: "Bansal Public School, Jaipur",
    detail: "CBSE Class XII and X",
    score: "89.8% / 93%",
    years: "2019 – 2022",
  },
];

export const endorsements = [
  { title: "McKinsey Forward Program", detail: "Leadership and professional skills" },
  { title: "Google for Startups: Prompt to Prototype", detail: "AI product building" },
  { title: "Smart India Hackathon 2023", detail: "Finalist among 200+ teams" },
  { title: "AWS AI/ML Scholar", detail: "ML and GenAI scholarship" },
  { title: "Microsoft #Include<Her> 4.0", detail: "Cohort member" },
  { title: "SheCodes Scholar 2023", detail: "ML, GenAI and full stack" },
  { title: "Karate, blue belt", detail: "District-level bronze medal" },
];
