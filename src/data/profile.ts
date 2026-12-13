// ─────────────────────────────────────────────────────────────────
// All editable site content lives here.
// Update projects, skills, qualifications, certifications, and
// interests by editing the arrays/objects below.
// ─────────────────────────────────────────────────────────────────

export const profile = {
  name: "Manan Badala",
  title: "Data & AI Builder",
  tagline: "Python · SQL · Multi-Agent AI · Power BI",
  summary:
    "Originally from Udaipur, Rajasthan — the City of Lakes — I'm an Electronics & Computer Engineering student with a strong curiosity for Data Analytics and Applied AI. Beyond building with data and code, I'm someone who enjoys the gym, good music, cricket, and heading out on mountain treks.",
  email: "mananbadala30@gmail.com",
  phone: "+91 9034853412",
  github: "https://github.com/Badala2306",
  githubUsername: "Badala2306",
  linkedin: "https://www.linkedin.com/in/manan-badala-0a4488297/",
  resumeFile: "/Manan_Badala_Resume.pdf"
};

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "kurved",
    role: "Data Analyst Intern",
    company: "Kurved Technologies",
    location: "Jaipur, India",
    period: "May 2026 – Jul 2026",
    bullets: [
      "Analyzed business datasets using Python, SQL, Excel, and Power BI to identify trends and support data-driven reporting.",
      "Cleaned and validated raw datasets by handling missing values, duplicates, and inconsistencies to improve data reliability.",
      "Developed a Power BI Business Performance and Sales Analytics Dashboard to track KPIs, analyze sales trends, and generate actionable insights."
    ]
  }
];

export type Qualification = {
  id: string;
  level: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  scoreLabel: string;
  score: string;
  highlights?: string[];
  coursework?: string[];
};

export const qualifications: Qualification[] = [
  {
    id: "btech",
    level: "Undergraduate",
    degree: "B.Tech in Electronics and Computer Engineering (ENC)",
    institution: "Thapar Institute of Engineering and Technology",
    location: "Patiala, Punjab, India",
    period: "2023 – May 2027",
    scoreLabel: "CGPA",
    score: "8.37 / 10",
    highlights: [
      "Received a merit-based scholarship of INR 1,50,000 during the second year of B.Tech",
      "Specializing in Applied AI, Multi-Agent RAG Systems, Data Analytics, and Database Engineering"
    ],
    coursework: [
      "Database Management Systems",
      "AI / Machine Learning",
      "Operating Systems",
      "Computer Networks",
      "Object-Oriented Programming"
    ]
  },
  {
    id: "class-12",
    level: "Senior Secondary (Class XII)",
    degree: "Class XII",
    institution: "MDS Senior Secondary School",
    location: "Udaipur, Rajasthan",
    period: "2023",
    scoreLabel: "Percentage",
    score: "90%",
    highlights: ["JEE Main: All India Rank 67,485"]
  }
];

export const education = {
  degree: qualifications[0].degree,
  university: qualifications[0].institution,
  location: qualifications[0].location,
  cgpa: qualifications[0].score,
  graduation: "May 2027",
  coursework: qualifications[0].coursework ?? []
};

export type SkillCategory = {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "ai-ml",
    title: "Generative AI & ML",
    subtitle: "Agentic workflows, RAG pipelines, evaluations, and Python ML libraries",
    items: [
      "LangGraph",
      "LangChain",
      "FastMCP",
      "Agentic RAG",
      "Hugging Face",
      "RAGAS",
      "Google Gemini",
      "Prompt Engineering",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn"
    ]
  },
  {
    id: "analytics-bi",
    title: "Data Analytics & BI",
    subtitle: "Turning raw transactional exports into stakeholder KPIs",
    items: [
      "SQL Analytics",
      "Power BI",
      "Microsoft Excel (Advanced)",
      "Power Query (M)",
      "PivotTables & Slicers",
      "Exploratory Data Analysis",
      "Data Cleaning",
      "Data Visualization",
      "KPI Reporting"
    ]
  },
  {
    id: "databases",
    title: "Databases & Vector Stores",
    subtitle: "Relational design, query optimization, and dense vector storage",
    items: [
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "ChromaDB",
      "FAISS",
      "CTEs & Window Functions",
      "Stored Procedures & Triggers",
      "3NF Schema Design"
    ]
  },
  {
    id: "backend-web",
    title: "Apps & Deployment",
    subtitle: "Shipping containerized AI tools and full-stack interfaces",
    items: [
      "Streamlit",
      "FastAPI",
      "React",
      "Next.js",
      "Express.js",
      "Docker",
      "Vercel",
      "Render",
      "Git & GitHub"
    ]
  },
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Core languages across analytics, AI, and systems",
    items: ["Python", "SQL", "C++", "C", "TypeScript", "HTML5 / CSS3"]
  }
];

export type ProjectCategory = "AI / ML" | "Data Analytics";

export type Project = {
  slug: string;
  category: ProjectCategory;
  title: string;
  description: string;
  stack: string[];
  github: string;
  liveDemo?: string;
  features: string[];
  metric: string;
};

export const projects: Project[] = [
  {
    slug: "opsmind",
    category: "AI / ML",
    title: "OpsMind — Agentic Research & Knowledge System",
    description:
      "5-agent LangGraph system integrating Agentic RAG, ChromaDB, Hugging Face embeddings, and FastMCP with an LLM Gateway, 3-tier safety guardrails, and a 250-case RAGAS evaluation suite.",
    stack: ["LangGraph", "ChromaDB", "Hugging Face", "FastMCP", "RAGAS"],
    github: "https://github.com/Badala2306/OpsMind",
    features: [
      "5-agent LangGraph orchestration for query planning, web/knowledge retrieval, evidence validation, and grounded synthesis",
      "LLM Gateway routing Llama 3.1 8B (planning/critique) and Llama 3.3 70B (synthesis) with 3-tier security guardrails",
      "Evaluated on a golden 250-case dataset with RAGAS across 5 metrics; 47/47 unit and integration tests passing"
    ],
    metric: "47/47 tests · 5-agent RAG"
  },
  {
    slug: "text-to-sql",
    category: "AI / ML",
    title: "QueryLoom — AI-Powered Text-to-SQL Application",
    description:
      "AI-powered Text-to-SQL web app built with Google Gemini, LangChain, and Streamlit that translates natural-language questions into SQL queries across 2 relational SQLite databases.",
    stack: ["Python", "LangChain", "Gemini", "SQLite", "Streamlit", "Docker"],
    github: "https://github.com/Badala2306/TextToSQL",
    liveDemo: "https://texttosql-93z5.onrender.com",
    features: [
      "Converts plain-English questions into executable SQL queries using Google Gemini and LangChain",
      "Integrates 2 SQLite relational databases inside a Streamlit UI for automated execution and table inspection",
      "Containerized with Docker and deployed live on Render"
    ],
    metric: "Live on Render · 2 SQLite DBs"
  },
  {
    slug: "risklens",
    category: "AI / ML",
    title: "RiskLens — Credit Risk Intelligence & ML Analytics",
    description:
      "Full-stack credit intelligence and portfolio risk analytics platform processing 2,500+ credit profiles with an interactive profit-utility threshold optimizer and Gemini AI insights.",
    stack: ["TypeScript", "React", "Express", "Gemini AI", "Tailwind CSS"],
    github: "https://github.com/Badala2306/RiskLens",
    features: [
      "Normalizes 2,500+ credit risk profiles across income, employment, loan intent, and credit history",
      "Interactive cost-benefit threshold optimizer to compute optimal lending decision cutoffs",
      "Full-stack TypeScript/React + Express architecture enhanced with Gemini AI risk summaries"
    ],
    metric: "2,500+ credit profiles modeled"
  },
  {
    slug: "ecommerce-clv",
    category: "Data Analytics",
    title: "E-Commerce Customer Analytics Dashboard",
    description:
      "Power BI dashboard aggregating 50,000+ transactions across 5+ KPIs, RFM customer segmentation, and retention analysis.",
    stack: ["Power BI", "Excel", "SQL"],
    github: "https://github.com/Badala2306/Ecommerce-Sales-Dashboard",
    features: [
      "RFM customer segmentation into 5 cohorts",
      "Tracked 8 revenue KPIs across the funnel",
      "Identified a 17% retention drop linked to checkout friction"
    ],
    metric: "50,000+ transactions"
  },
  {
    slug: "monday-coffee",
    category: "Data Analytics",
    title: "Monday Coffee Expansion Analysis",
    description:
      "PostgreSQL city-expansion analysis using multi-table JOINs, CTEs, and window functions to rank launch cities.",
    stack: ["PostgreSQL", "SQL", "CTEs", "Window Functions"],
    github: "https://github.com/Badala2306/Monday-Coffee-SQL-Analysis",
    features: [
      "Answered 10+ real business questions with multi-table JOINs",
      "Ranked cities by estimated consumers and rent-to-sales ratio",
      "Shortlisted top 3 cities for launch using window functions"
    ],
    metric: "10+ business queries"
  },
  {
    slug: "netflix-dashboard",
    category: "Data Analytics",
    title: "Netflix Content Analysis Dashboard",
    description:
      "Interactive Excel dashboard breaking down Netflix's catalog across Movies vs. TV Shows, ratings, countries, and genres.",
    stack: ["Excel", "PivotTables", "PivotCharts", "Slicers"],
    github: "https://github.com/Badala2306/Netflix-Excel-Dashboard",
    features: [
      "Cleaned null values and standardized multi-attribute catalog fields prior to analysis",
      "Built interactive slicers filtering by country, rating, release year, and genre",
      "Surfaced Movies vs. TV Shows mix and multi-year content release trends"
    ],
    metric: "Catalog trend analysis"
  },
  {
    slug: "bookstore-db",
    category: "Data Analytics",
    title: "Bookstore Management System",
    description:
      "Normalized 3NF MySQL database across 8+ tables with 5+ stored procedures, triggers, and indexed query optimization.",
    stack: ["MySQL", "SQL"],
    github: "https://github.com/Badala2306/BookStore-Management-System",
    features: [
      "8+ table schema normalized to 3NF",
      "5+ stored procedures & triggers for automated alerts",
      "Indexing cut average query time on 10,000+ record datasets"
    ],
    metric: "3NF · 8+ tables"
  },
  {
    slug: "fnp-dashboard",
    category: "Data Analytics",
    title: "FNP Sales Analytics Dashboard",
    description:
      "Gifting e-commerce Excel dashboard built with Power Query (M) cleaning, PivotTables, and dynamic slicers.",
    stack: ["Excel", "Power Query", "PivotTables", "Slicers"],
    github: "https://github.com/Badala2306/FNP-Excel-Sales-Dashboard",
    features: [
      "PivotTables, PivotCharts, and slicers for interactive exploration",
      "Cleaned raw transactional data with Power Query (M language)",
      "Resolved nulls, duplicates, and inconsistent date formats"
    ],
    metric: "Power Query + KPI view"
  },
  {
    slug: "dominos-sales",
    category: "Data Analytics",
    title: "Domino's Store Sales Analysis",
    description:
      "12+ months of transactional sales time-series analysis in Power BI and Excel uncovering a 23% promotional revenue lift.",
    stack: ["Power BI", "Excel", "SQL"],
    github: "https://github.com/Badala2306",
    features: [
      "Uncovered a 23% revenue spike during promotional periods",
      "Designed 10+ KPIs — Revenue, AOV, Order Volume, Growth Rate",
      "Cleaned 1,500+ null values, improving data quality by 98%"
    ],
    metric: "+23% promo lift"
  },
  {
    slug: "road-accident",
    category: "Data Analytics",
    title: "Road Accident Dashboard",
    description:
      "Interactive Excel dashboard analyzing 3.7 lakh+ accident records across time, location, and severity.",
    stack: ["Excel", "PivotTables", "KPI Cards"],
    github: "https://github.com/Badala2306/Road-Accident-Dashboard",
    features: [
      "PivotTables, PivotCharts, KPI Cards, Slicers, and Timelines",
      "Standardized raw data — resolved missing values & duplicates",
      "Surfaced trends enabling data-driven road-safety insights"
    ],
    metric: "370,000+ records"
  }
];

export const certifications = [
  { name: "Data Analytics Job Simulation", issuer: "Deloitte (via Forage)" },
  { name: "Cyber Security Job Simulation", issuer: "Deloitte (via Forage)" },
  { name: "Financial Derivatives and Risk Management", issuer: "Future First" },
  { name: "OCI AI Foundations", issuer: "Oracle" },
  { name: "PCB Design and Fabrication", issuer: "Thapar Institute" },
  { name: "Shape Detection Using Python (OpenCV)", issuer: "Self-directed" },
  { name: "IoT Fundamentals", issuer: "Self-directed" }
];

export const achievements = [
  "Data Analyst Intern at Kurved Technologies (May–Jul 2026) — Power BI, SQL & Python reporting",
  "INR 1,50,000 merit-based scholarship in 2nd year B.Tech at Thapar Institute (CGPA 8.37/10)",
  "Shipped 10 AI & Analytics projects including 5-agent RAG (OpsMind) & live Text-to-SQL (QueryLoom)"
];

export type Interest = {
  id: string;
  title: string;
  icon: "dumbbell" | "music" | "trophy" | "mountain" | "sparkles";
  tagline: string;
  description: string;
  tags: string[];
};

export const interests: Interest[] = [
  {
    id: "gym",
    title: "Gym & Fitness",
    icon: "dumbbell",
    tagline: "Consistency over intensity",
    description:
      "Regular strength training keeps my daily routine structured and focused — tracking sets, progressive overload, and recovery feels a lot like optimizing metrics over time.",
    tags: ["Strength Training", "Progressive Overload", "Discipline"]
  },
  {
    id: "music",
    title: "Listening to Music",
    icon: "music",
    tagline: "Soundtrack for deep work & workouts",
    description:
      "Music is always on while writing SQL queries, building AI agents, or hitting the gym — helping me stay locked into flow state during long sessions.",
    tags: ["Focus Playlists", "Workout Mixes", "Chill Vibes"]
  },
  {
    id: "cricket",
    title: "Cricket",
    icon: "trophy",
    tagline: "Strategy, stats & match-day energy",
    description:
      "Whether playing on the ground or analyzing match situations, cricket brings together teamwork, pressure handling, and real-time decision-making.",
    tags: ["Team Sport", "Match Strategy", "Sports Analytics"]
  },
  {
    id: "trekking",
    title: "Trekking & Mountains",
    icon: "mountain",
    tagline: "Mountain person at heart",
    description:
      "Love going on treks and escaping into the mountains whenever I get the chance — high-altitude trails, fresh air, and the steady climb always reset my perspective.",
    tags: ["Mountain Trails", "Trekking", "Outdoors"]
  }
];
