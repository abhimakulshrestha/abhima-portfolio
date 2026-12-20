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
      "Built an agentic AI product that migrates dashboards between Celonis, Power BI and ARIS, cutting client conversion time by 30%.",
      "Built reusable RAG and vector retrieval for context-aware KPI mapping between BI and process-mining platforms.",
      "Shipped an LLM chatbot for a pet food client that resolves e-commerce, production and ITSM issues, with semantic caching and guardrails.",
      "Found workforce absence drivers with EDA and hypothesis testing, supporting a 3% drop in absenteeism.",
    ],
  },
  {
    company: "TwynUp",
    role: "Machine Learning Engineer",
    promotedFrom: "Promoted from Software Development & ML Intern",
    city: "Mumbai",
    from: "Jan 2026",
    to: "Jun 2026",
    ink: "coral",
    points: [
      "Architected a 14-stage Gemini video-intelligence pipeline (FastAPI, Celery, Redis, PostgreSQL) processing 50+ matches a week at 88% event accuracy.",
      "Cut failure reruns by 60% and runtime by 35%; automated FFmpeg highlights removed 70% of manual editing.",
      "IoU temporal deduplication for sub-2 s sync across multi-camera feeds, with live SSE progress in a Next.js dashboard.",
      "Trained OpenWakeWord models with MLflow; as an intern, built sub-200 ms WebSocket dashboards and CI/CD that cut deploys by 25%.",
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
    items: ["LLMs", "RAG", "Agentic AI", "LangChain", "OpenAI API", "Gemini", "Embeddings", "Vector DBs", "Semantic caching", "Guardrails", "Prompt engineering", "Function calling", "MCP", "Claude API"],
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
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "SQLAlchemy", "Databricks", "Celonis", "ARIS", "Power BI", "Tableau"],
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
  { city: "Mumbai", code: "BOM", note: "TwynUp", year: "2026", lat: 19.08, lng: 72.88 },
  { city: "Bengaluru", code: "BLR", note: "OFI Services", year: "Now", lat: 12.97, lng: 77.59 },
];

export type Project = {
  name: string;
  code: string;
  date: string;
  kind: string;
  stack: string[];
  blurb: string;
  metric: { value: string; label: string };
  repo: string;
  live?: string;
  featured?: boolean;
};

const gh = (repo: string) => `https://github.com/abhimakulshrestha/${repo}`;

// Newest first. Featured projects get a full boarding pass; the rest get a ticket.
export const projects: Project[] = [
  {
    name: "SOSH'SS",
    code: "SSS 012",
    date: "Dec 2026",
    kind: "Community platform",
    stack: ["Next.js", "TypeScript", "pnpm monorepo", "Base UI"],
    blurb: "Brings creators, brands, agencies and social media managers into one community: role-based workspaces, a shared requirements board, opportunities and portfolios.",
    metric: { value: "4", label: "roles in one workspace" },
    repo: gh("Sosh-ss"),
    live: "https://sosh-ss.vercel.app",
    featured: true,
  },
  {
    name: "AI Weather Update",
    code: "WTH 010",
    date: "Oct 2026",
    kind: "Web app",
    stack: ["Next.js", "Gemini", "Open-Meteo"],
    blurb: "Weather dashboard with Gemini forecast summaries, 24-hour and 7-day views, and an outdoor planner.",
    metric: { value: "7", label: "day forecast" },
    repo: gh("Ai_Weather_Upadate"),
    live: "https://ai-weather-update.vercel.app",
  },
  {
    name: "AI Currency Converter",
    code: "FX 030",
    date: "Oct 2026",
    kind: "Web app",
    stack: ["Next.js", "Gemini", "Playwright"],
    blurb: "Converts across 30 currencies from plain sentences like \"100 USD to INR\", with a travel budget planner, side-by-side comparisons and cross-browser tests.",
    metric: { value: "30", label: "currencies" },
    repo: gh("AI_Cureency_Convertor"),
    live: "https://ai-currency-converter-five.vercel.app",
    featured: true,
  },
  {
    name: "YouTube AI Analyzer",
    code: "YTA 009",
    date: "Sep 2026",
    kind: "Chrome extension",
    stack: ["FastAPI", "Groq GPT-OSS", "Qwen", "Chrome extension"],
    blurb: "A Chrome side panel that turns any video into transcript analysis, goal-based watch plans, visual insights from frames, claim checks and study sets.",
    metric: { value: "9", label: "AI tools in one side panel" },
    repo: gh("AI_Youtuble_Video_Analyser"),
    featured: true,
  },
  {
    name: "AI Customer Support Bot",
    code: "CSB 025",
    date: "Oct 2025",
    kind: "API",
    stack: ["Flask", "OpenAI API", "SQLite"],
    blurb: "Support bot that blends GPT answers with FAQ matching, escalates low-confidence replies and logs analytics.",
    metric: { value: "24/7", label: "support" },
    repo: gh("AI_CUSTOMER_SUPPORT_BOT"),
  },
  {
    name: "Vaulto Cloud",
    code: "VLT 025",
    date: "Oct 2025",
    kind: "Web app",
    stack: ["Express", "Firebase", "MongoDB"],
    blurb: "Cloud file storage with JWT sign-in, drag-and-drop uploads to Firebase and a personal dashboard.",
    metric: { value: "JWT", label: "secured" },
    repo: gh("Vaulto-cloud"),
    live: "https://vaulto-cloud.vercel.app",
  },
  {
    name: "RLS Guard Dog",
    code: "RLS 025",
    date: "Sep 2025",
    kind: "Web app",
    stack: ["Next.js", "Supabase", "MongoDB"],
    blurb: "Classroom progress tracker where Supabase row-level security decides what students, teachers and heads can see.",
    metric: { value: "3", label: "roles" },
    repo: gh("rls-guard-dog"),
    live: "https://rls-guard-dog-omega.vercel.app",
  },
  {
    name: "MediVox",
    code: "MDX 026",
    date: "Sep 2025",
    kind: "Web app",
    stack: ["Next.js", "TypeScript", "OpenAI API", "VapiAI", "PostgreSQL", "Clerk"],
    blurb: "Voice consultations with 10+ AI doctor specialists, live transcription and automated medical reports for 1,000+ users.",
    metric: { value: "80%", label: "less documentation time" },
    repo: gh("medivox-ai-medical-assistant"),
    live: "https://medivox-ai-medical-assistant-55iw.vercel.app",
    featured: true,
  },
  {
    name: "Olympic Analysis",
    code: "OLY 120",
    date: "Jun 2025",
    kind: "Dashboard",
    stack: ["Python", "Streamlit", "Plotly"],
    blurb: "120 years of Olympic data: medal tallies, country trends and athlete demographics across 10+ filters.",
    metric: { value: "120", label: "years of data" },
    repo: gh("Olympic-Analysis-Web-App"),
    live: "https://olympic-analysis-web-app-hkuqbmedlv7afdzvsazhz7.streamlit.app",
  },
  {
    name: "AI Image Enhancer",
    code: "IMG 040",
    date: "Jun 2025",
    kind: "Web app",
    stack: ["React", "Vite", "PicWish API"],
    blurb: "Drag-and-drop enhancer for noise, sharpness and colour, with batches of up to 10 images and 40% faster turnaround.",
    metric: { value: "40%", label: "faster" },
    repo: gh("AI-Image-Enhancer"),
    live: "https://ai-image-enhancer-pearl-nu.vercel.app",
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
  { title: "McKinsey.org Forward Program", detail: "Forward badge, 2026" },
  { title: "Google Startup School: Prompt to Prototype", detail: "Google with Scaler, 2025" },
  { title: "Smart India Hackathon 2023", detail: "Internal-round finalist among 200+ teams" },
  { title: "AWS AI/ML Nanodegree", detail: "DeepRacer scholarship with Udacity, 2023" },
  { title: "Microsoft #Include<Her> 4.0", detail: "Microsoft Azure and Reskill, 2023" },
  { title: "SheCodes Scholar 2023", detail: "ML, GenAI and full stack" },
  { title: "Karate, blue belt", detail: "District-level bronze medal" },
];

export const certifications = [
  { issuer: "Anthropic", items: ["Claude Code in Action", "Building with the Claude API", "Introduction to Model Context Protocol", "Introduction to Agent Skills", "Claude 101"], year: "2026", tone: "bg-coral" },
  { issuer: "Databricks", items: ["Data Engineering + Machine Learning", "Data Engineering + Generative AI", "Data Engineering + SQL Analytics and BI"], year: "2026", tone: "bg-sun" },
  { issuer: "ARIS", items: ["Process Mining SaaS Essentials"], year: "2026", tone: "bg-mint" },
  { issuer: "Sheryians Coding School", items: ["Java & DSA Domination"], year: "2026", tone: "bg-sky" },
];
