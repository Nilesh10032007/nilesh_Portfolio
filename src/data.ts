import { Project, Experience, SkillCategory, Education } from "./types";

export const PERSONAL_INFO = {
  name: "Nilesh Choudhary",
  title: "GenAI & Fullstack Developer",
  tagline: "Bridging the gap between cutting-edge Artificial Intelligence and beautiful, high-performance web systems.",
  bio: "I am a Computer Science undergraduate specializing in Artificial Intelligence and Data Science. As an active builder in the generative AI space, I develop production-ready RAG pipelines, multi-agent frameworks, and highly polished web portals. From fine-tuning vector search architectures to building responsive, pixel-perfect user interfaces, I craft software that matters.",
  location: "Jaipur, Rajasthan, India",
  email: "nilesh11cho@gmail.com",
  github: "https://github.com/Nilesh10032007",
  linkedin: "https://www.linkedin.com/in/nilesh-choudhary-5137ab229",
};

export const EDUCATION: Education[] = [
  {
    degree: "B.Tech, Computer Science Engineering (AI & Data Science)",
    institution: "JECRC University",
    period: "2024 – 2028",
    grade: "9.50 / 10 CGPA",
    location: "Jaipur, India",
  },
];

export const SKILLS: SkillCategory[] = [
  {
    title: "GenAI & LLM",
    skills: ["LangChain", "RAG Pipelines", "Prompt Engineering", "FAISS", "LangGraph", "Multi-Agent Systems"],
    icon: "Brain",
  },
  {
    title: "AI / ML",
    skills: ["Hugging Face (Transformers, Spaces)", "OpenAI APIs", "Vector DBs (Chroma, FAISS)", "Pytorch", "Reinforcement Learning"],
    icon: "Cpu",
  },
  {
    title: "Web Development",
    skills: ["React.js", "Next.js", "Node.js", "Express.js", "FastAPI", "Docker", "Vite", "Tailwind CSS"],
    icon: "CodeXml",
  },
  {
    title: "Databases",
    skills: ["MongoDB", "Supabase", "SQL", "PostgreSQL"],
    icon: "Database",
  },
  {
    title: "Languages",
    skills: ["Python (Advanced)", "JavaScript", "TypeScript", "C++", "SQL"],
    icon: "Terminal",
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: "exp1",
    role: "Web Development Intern",
    company: "Secrateye",
    period: "2025 – Present",
    description: "Spearheading modern frontend developments and implementing interactive visual interfaces.",
    bulletPoints: [
      "Developed highly responsive and fluid web applications using React.js and modern build chains.",
      "Optimized client-side bundle size, improving rendering performance by 25%.",
      "Collaborated actively across the full development lifecycle from wireframes to final production deployment.",
    ],
  },
  {
    id: "exp2",
    role: "Information Technology Coordinator",
    company: "IAESTE LC JECRC, JECRC University",
    period: "2025 – Present",
    description: "Driving international technical and coordination efforts for students, alongside full-stack product building.",
    bulletPoints: [
      "Coordinated international internship-exchange operations and student outreach drives.",
      "Co-developed and launched the official IAESTE LC JECRC Member Portal using React, Node.js, and Express.",
      "Integrated real-time communications and verification workflows for exchange candidates.",
    ],
    link: "https://iaeste.org/",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "proj1",
    title: "VetaAI",
    description: "AI-Powered Medical Report Simplification & Triage Agent",
    detailedDescription: "A full-scale Generative AI medical translator that converts dense clinical health files and reports into highly readable summaries. Built with high-efficiency similarity lookups and localized grounding to eliminate hallucinations.",
    tags: ["GenAI", "RAG", "FastAPI", "FAISS", "React", "Supabase"],
    tech: ["FastAPI", "LangChain", "FAISS", "GCP", "React", "Supabase", "Docker", "HuggingFace"],
    role: "Lead AI & Backend Developer",
    githubUrl: "https://github.com/Nilesh10032007",
    accolade: "Winner - National Health Hackathon, JECRC University",
    highlights: [
      "Designed an end-to-end RAG pipeline featuring OCR document ingestion and smart chunk embedding.",
      "Built low-latency document semantic matching leveraging localized FAISS databases.",
      "Integrated a custom conversational LLM agent optimized for medical jargon simplification and high-precision clinical triage guidelines.",
    ],
  },
  {
    id: "proj2",
    title: "CodeGuardian",
    description: "Medical Triage AI Agentic Benchmarking Environment",
    detailedDescription: "An agentic environment designed to simulate clinical decisions, triage logic, and critical hospital triage workloads, allowing developer evaluations of LLM reasoning under high pressure.",
    tags: ["Agentic AI", "LangGraph", "Python", "Reinforcement Learning", "PyTorch"],
    tech: ["Python", "LangGraph", "LLM Agents", "OpenEnv", "HuggingFace Spaces", "PyTorch"],
    role: "Sole Creator",
    githubUrl: "https://github.com/Nilesh10032007",
    accolade: "Deployed - Scaler x Meta PyTorch Hackathon",
    highlights: [
      "Engineered multi-step AI agent task planners and reasoning loops using LangGraph pipelines.",
      "Implemented observation states, custom reward triggers, and score escalations for stable reinforcement learning models.",
      "Created a web dashboard hosted live on Hugging Face Spaces for interactive agent visualization and benchmarking runs.",
    ],
  },
  {
    id: "proj3",
    title: "FindMyEvent",
    description: "MERN Event Management & Booking Platform",
    detailedDescription: "A comprehensive, modern full-stack application enabling secure user registrations, reservation slots, live calendar booking, and transactional ticket verification via email OTP systems.",
    tags: ["Fullstack", "MERN", "MongoDB", "OAuth", "OTP Auth"],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Scope3Auth", "Nodemailer"],
    role: "Fullstack Developer",
    githubUrl: "https://github.com/Nilesh10032007",
    accolade: "Production Grade Utility",
    highlights: [
      "Developed fully scalable MongoDB reservation structures preventing double-booking race conditions.",
      "Built custom authentication guards using Scope3Auth alongside email OTP generators for seamless passwordless logins.",
      "Implemented dynamic admin reports, ticket download portals, and booking tracking analytics.",
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Open-Source Validator",
    detail: "Published custom TypeScript-React validation utility library on NPM. Implements high-performance debounce, throttle, and schema validations with active developers using it.",
  },
  {
    title: "Hackathon Winner",
    detail: "Secured First Place at the JECRC University National Health Hackathon, competing against 50+ regional teams with the VetaAI medical system.",
  },
  {
    title: "Academic Excellence",
    detail: "Maintained a top-tier CGPA of 9.50/10.00 in Computer Science Engineering (AI & Data Science) curriculum.",
  },
];
