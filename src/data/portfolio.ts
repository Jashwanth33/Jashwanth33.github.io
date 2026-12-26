// ---------------------------------------------------------------------------
// Portfolio content — edit this file to update the whole site.
// ---------------------------------------------------------------------------

import avatarImg from "../assets/avatar.svg";
import gradingImg from "../assets/project-grading.svg";
import cropImg from "../assets/project-crop.svg";
import govguardImg from "../assets/project-govguard.svg";

export const avatar = avatarImg;

export const profile = {
  name: "Ponnapati Madhu Jashwanth",
  initials: "MJ",
  username: "Jashwanth33",
  role: "AI Engineer",
  tagline: "Generative AI & Data Engineering | Python, LLMs, RAG",
  status: "Open to work",
  location: "Chennai, Tamil Nadu",
  phone: "+91 93476 56687",
  email: "madhujaswanth74@gmail.com",
};

export const links = {
  github: "https://github.com/Jashwanth33",
  linkedin: "https://linkedin.com/in/madhujashwanth",
  email: "mailto:madhujaswanth74@gmail.com",
  phone: "tel:+919347656687",
};

export const aboutItems = [
  {
    highlight: "Generative AI specialist",
    text: " end-to-end systems: LLM-powered applications, RAG pipelines, vector-based retrieval, and agentic multi-agent architectures.",
  },
  {
    highlight: "Strong NLP foundation",
    text: " — tokenization, embeddings, Transformers — plus orchestration frameworks like LangChain, LlamaIndex and LangGraph.",
  },
  {
    highlight: "Data engineering & ML",
    text: " hands-on: predictive modeling, feature engineering, and production-style deployment with rigorous evaluation.",
  },
  {
    highlight: "Concept to production",
    text: " known for taking projects from idea to deployed, with Git/GitHub-based collaboration throughout.",
  },
];

export const skills: Array<{ name: string; icon: string }> = [
  { name: "Python", icon: "🐍" },
  { name: "LangChain", icon: "🔗" },
  { name: "LlamaIndex", icon: "🦙" },
  { name: "LangGraph", icon: "📊" },
  { name: "RAG", icon: "📚" },
  { name: "LLMs", icon: "🧠" },
  { name: "OpenAI API", icon: "🤖" },
  { name: "Google Gemini", icon: "✨" },
  { name: "Groq", icon: "⚡" },
  { name: "Hugging Face", icon: "🤗" },
  { name: "Transformers", icon: "🔄" },
  { name: "PyTorch", icon: "🔥" },
  { name: "TensorFlow", icon: "🧱" },
  { name: "Scikit-learn", icon: "📈" },
  { name: "Pandas", icon: "🐼" },
  { name: "NumPy", icon: "🔢" },
  { name: "FAISS", icon: "🎯" },
  { name: "Pinecone", icon: "🌲" },
  { name: "FastAPI", icon: "🚀" },
  { name: "React", icon: "⚛️" },
  { name: "SQL", icon: "🗄️" },
  { name: "AWS", icon: "☁️" },
  { name: "LangSmith", icon: "🔍" },
  { name: "Git", icon: "🌿" },
  { name: "Multi-Agent Systems", icon: "🤝" },
  { name: "Fine-Tuning", icon: "🎛️" },
  { name: "Smolagents", icon: "🐜" },
  { name: "Seaborn", icon: "🎨" },
];

export interface Project {
  name: string;
  role: string;
  year: string;
  impact: string;
  tech: string[];
  github?: string;
  demo?: string;
  paper?: boolean;
  badge?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    name: "ML-Based Grading & Doubt Triage Pipeline for LMS",
    role: "ML Engineer & Backend Developer",
    year: "2026",
    impact:
      "Automated code-submission grading and doubt routing with explainable, auditable decisions, removing manual triage bottlenecks in an LMS.",
    tech: ["FastAPI", "React", "Scikit-learn", "LightGBM", "XGBoost", "TF-IDF + Naive Bayes", "SHAP", "SMOTE"],
    github: "https://github.com/Jashwanth33/grading-pipeline",
    badge: "8 models",
    image: gradingImg,
  },
  {
    name: "Efficient Crop Recommendation System Using ML",
    role: "Lead Author & Researcher",
    year: "2026",
    impact:
      "Published a peer-reviewable ML framework with 92% prediction accuracy, built for real-time IoT precision-agriculture use.",
    tech: ["Python", "Random Forest", "Flask REST API", "Confusion Matrix", "Precision-Recall / F1"],
    paper: true,
    badge: "92% accuracy",
    image: cropImg,
  },
  {
    name: "AI-GovGuard: AI Governance Risk Assessment Platform",
    role: "Full-Stack Developer & AI Governance Engineer",
    year: "2026",
    impact:
      "Deployed a decision-support tool that scores AI use cases across 10 governance dimensions with evidence-backed, audit-ready recommendations.",
    tech: ["React", "FastAPI", "SQLite", "LLM Intelligence Layer", "Rules Engine", "REST API"],
    github: "https://github.com/Jashwanth33",
    badge: "10 dimensions",
    image: govguardImg,
  },
];

export interface EducationEntry {
  institution: string;
  degree: string;
  period: string;
  detail: string;
  status: "current" | "past" | "future";
}

export const education: EducationEntry[] = [
  {
    institution: "Vel Tech University, Chennai",
    degree: "B.Tech, Computer Science Engineering (AI/ML Specialization)",
    period: "2022 – 2026",
    detail: "CGPA: 9.1/10",
    status: "current",
  },
  {
    institution: "Sai Siddhartha Junior College, Banaganapalli",
    degree: "Class 12 (MPC)",
    period: "2020 – 2022",
    detail: "GPA: 8.45/10",
    status: "past",
  },
  {
    institution: "Nehru English Medium High School, Banaganapalli",
    degree: "Class 10",
    period: "2020",
    detail: "98%",
    status: "past",
  },
];

export const certifications: Array<{ title: string; detail: string }> = [
  {
    title: "Complete Generative AI Course with LangChain & Hugging Face",
    detail:
      "Krish Naik, 70 hours — LLM applications, RAG pipelines, LangChain memory and chains, Hugging Face open-source models, Groq inference, vector databases, API deployment",
  },
  {
    title: "AWS Certified Machine Learning",
    detail: "Data engineering, data pipelines, modeling, and ML deployment workflows",
  },
  {
    title: "Infosys Springboard AI Certification",
    detail: "Enterprise infrastructure design patterns and production ML pipelines",
  },
  {
    title: "Introduction to LangGraph",
    detail: "Python agent orchestration and stateful multi-step workflows",
  },
  {
    title: "Agentic AI Fundamentals",
    detail: "Hugging Face",
  },
];

export const achievements: Array<{ title: string; detail: string }> = [
  {
    title: "KPMG 24-Hour Hackathon",
    detail: "Built ML-driven root-cause analysis systems in a cross-functional sprint team.",
  },
  {
    title: "HackerOne Bug Bounty",
    detail: "Identified and disclosed security vulnerabilities on production web systems.",
  },
  {
    title: "State Level Baseball Competition",
    detail: "Active tournament participant.",
  },
];

export const footerQuote =
  "The best way to predict the future is to build it — one model, one pipeline, one commit at a time.";
