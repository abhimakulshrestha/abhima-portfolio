// Single source of truth for all portfolio content. Edit here, not in components.

export const profile = {
  surname: "Kulshrestha",
  givenNames: "Abhima",
  role: "Junior Data Scientist",
  focus: "GenAI, RAG and machine learning engineer",
  nationality: "Indian",
  base: "Bengaluru, India",
  passportNo: "AK2004VIT",
  issued: "Jun 2026",
  authority: "OFI Services",
  summary:
    "I build GenAI agents, RAG systems and ML pipelines that turn messy data into decisions. Currently mapping KPIs between BI and process-mining platforms at OFI Services.",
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
  ink: "red" | "blue" | "green";
  points: string[];
};

export const visas: Visa[] = [
  {
    company: "OFI Services",
    role: "Junior Data Scientist",
    city: "Bengaluru",
    from: "Jun 2026",
    to: "Present",
    ink: "blue",
    points: [
      "Built a GenAI agent converting dashboards and KPIs across ARIS, Power BI and Celonis, cutting client conversion time by 30%.",
      "Built reusable RAG and vector retrieval for context-aware KPI mapping between BI and process-mining platforms.",
      "Shipped a multi-domain RAG chatbot for e-commerce, ITSM and production planning with semantic caching, an LLM harness and guardrails.",
      "Found workforce absence drivers with EDA and hypothesis testing, supporting a 3% drop in absenteeism.",
    ],
  },
  {
    company: "Manya Fintech (TwynUp)",
    role: "Machine Learning Engineer",
    promotedFrom: "Software Engineer & ML Intern, Jan – Mar 2026",
    city: "Mumbai",
    from: "Jan 2026",
    to: "Jun 2026",
    ink: "red",
    points: [
      "Built a FastAPI sports-video pipeline (Celery, Redis, PostgreSQL, Gemini, OpenCV) for cricket and pickleball highlights at 88% accuracy over 50+ matches a week.",
      "Fused scorecards, visual shot cues and replay detection to verify boundaries and pick best-shot clips.",
      "Added parallel inference, checkpoint recovery and FFmpeg highlights: 60% fewer reruns, 35% faster, 70% less manual editing.",
      "Trained OpenWakeWord voice-activation models with MLflow evaluation; built React dashboards on sub-200 ms WebSocket feeds.",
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
    ink: "blue",
    points: [
      "Built a mental-health fitness tracker with linear regression on 10 features.",
      "Raised R² by 15% with feature engineering and GridSearchCV; 82% stress-prediction accuracy.",
    ],
  },
];

export type StampGroup = {
  title: string;
  shape: "circle" | "rect" | "oval" | "ticket";
  ink: "red" | "blue" | "green" | "violet";
  items: string[];
};

export const stamps: StampGroup[] = [
  {
    title: "GenAI & LLMs",
    shape: "circle",
    ink: "violet",
    items: ["LLMs", "RAG", "Agentic AI", "LangChain", "OpenAI API", "Gemini", "Embeddings", "Vector DBs", "Semantic caching", "Guardrails", "Prompt engineering", "Function calling"],
  },
  {
    title: "ML & Analytics",
    shape: "rect",
    ink: "red",
    items: ["PyTorch", "TensorFlow", "Scikit-learn", "Pandas", "NumPy", "OpenCV", "EDA", "Feature engineering", "Hypothesis testing", "Model evaluation"],
  },
  {
    title: "Languages",
    shape: "oval",
    ink: "blue",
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
    ink: "blue",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "SQLAlchemy", "Celonis", "ARIS", "Power BI", "Tableau"],
  },
  {
    title: "Cloud & DevOps",
    shape: "circle",
    ink: "red",
    items: ["Docker", "Kubernetes", "AWS", "MLflow", "CI/CD", "Git"],
  },
];

// Journey stops in chronological order. lat/lng used to plot on the chart.
export const journey = [
  { city: "Jaipur", note: "School, CBSE", year: "2019", lat: 26.91, lng: 75.79 },
  { city: "Sehore", note: "B.Tech, VIT Bhopal", year: "2022", lat: 23.2, lng: 77.08 },
  { city: "Hyderabad", note: "SignSetu", year: "2025", lat: 17.39, lng: 78.49 },
  { city: "Mumbai", note: "Manya Fintech", year: "2026", lat: 19.08, lng: 72.88 },
  { city: "Bengaluru", note: "OFI Services", year: "Now", lat: 12.97, lng: 77.59 },
];

export type BoardingPass = {
  name: string;
  code: string;
  stack: string[];
  blurb: string;
  metric: { value: string; label: string };
  href?: string;
};

export const projects: BoardingPass[] = [
  {
    name: "MediVox",
    code: "MDX",
    stack: ["Next.js", "TypeScript", "OpenAI API", "VapiAI", "PostgreSQL", "Clerk"],
    blurb:
      "Voice-based AI medical consultations with 10+ doctor personas for 1,000+ users, 95% consultation accuracy and automated reports.",
    metric: { value: "80%", label: "less documentation time" },
    href: "https://github.com/abhimakulshrestha",
  },
  {
    name: "Olympic Analysis",
    code: "OLY",
    stack: ["Python", "Pandas", "Streamlit", "Plotly"],
    blurb:
      "Interactive analytics over 35,000+ athletes and 120 years of Olympic data, with 10+ filters and medal and country views.",
    metric: { value: "60%", label: "faster insight retrieval" },
    href: "https://github.com/abhimakulshrestha",
  },
];

export const education = [
  {
    school: "Vellore Institute of Technology, Bhopal",
    detail: "B.Tech, Computer Science and Engineering",
    score: "CGPA 8.52 / 10",
    years: "2022 – 2026",
  },
  {
    school: "Bansal Public School, Jaipur",
    detail: "CBSE Class XII and X",
    score: "89.8% and 93%",
    years: "2019 – 2022",
  },
];

export const endorsements = [
  { title: "McKinsey Forward Program", detail: "Selected for leadership and professional skills." },
  { title: "Google for Startups: Prompt to Prototype", detail: "AI product building and rapid prototyping." },
  { title: "Smart India Hackathon 2023", detail: "Finalist among 200+ teams." },
  { title: "AWS AI/ML Scholar", detail: "Scholarship in ML and GenAI." },
  { title: "Microsoft #Include<Her> 4.0", detail: "Cohort member." },
  { title: "SheCodes Scholar 2023", detail: "ML, GenAI and full-stack development." },
  { title: "Karate, blue belt", detail: "District-level bronze medalist." },
];
