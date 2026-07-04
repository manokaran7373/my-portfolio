import {
  Bot,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Globe2,
  GraduationCap,
  Layers3,
  LockKeyhole,
  MessageSquareText,
  Rocket,
  Server,
  ShieldCheck,
  Smartphone,
  Workflow,
} from "lucide-react";

export const profile = {
  name: "Manokaran Kumar",
  role: "Python, AI & Full-Stack Developer",
  location: "Chennai, India",
  email: "manokarank1916@gmail.com",
  phone: "+91 7373232074",
  whatsapp: "917373232074",
  github: "https://github.com/manokaran7373",
  linkedin: "https://www.linkedin.com/in/manokaran-kumar-49a49b2a1",
  resume: "/Manokaran_K_Resume.pdf",
  availability: "Available for freelance projects and full-time roles",
  summary:
    "I build reliable AI products, backend systems, and modern web experiences with Python, FastAPI, Django, React, and LLM tooling.",
};

export const stats = [
  { label: "Years Experience", value: "2+" },
  { label: "Projects Completed", value: "20+" },
  { label: "Client & Team Builds", value: "10+" },
  { label: "Core Technologies", value: "20+" },
];

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Resume", href: "/resume" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const skills = [
  { name: "Python", category: "Backend", level: 92 },
  { name: "FastAPI", category: "Backend", level: 90 },
  { name: "Django", category: "Backend", level: 84 },
  { name: "Flask", category: "Backend", level: 78 },
  { name: "React", category: "Frontend", level: 84 },
  { name: "React Native", category: "Mobile", level: 72 },
  { name: "Next.js", category: "Frontend", level: 82 },
  { name: "LangChain", category: "AI", level: 86 },
  { name: "LamaIndex", category: "AI", level: 80 },
  { name: "Crew AI", category: "AI", level: 86 },
  { name: "AI/LLMs", category: "AI", level: 88 },
  { name: "RAG", category: "AI", level: 83 },
  { name: "Machine Learning", category: "AI", level: 80 },
  { name: "Computer Vision", category: "AI", level: 74 },
  { name: "SQL", category: "Database", level: 86 },
  { name: "PostgreSQL", category: "Database", level: 84 },
  { name: "MongoDB", category: "Database", level: 78 },
  { name: "Docker", category: "DevOps", level: 78 },
  { name: "Git & GitHub", category: "Workflow", level: 88 },
  { name: "AWS", category: "Cloud", level: 76 },
  { name: "REST APIs", category: "Backend", level: 92 },
  { name: "WebSockets", category: "Backend", level: 78 },
  { name: "Authentication & Security", category: "Security", level: 82 },
];

export const services = [
  {
    title: "AI Application Development",
    icon: BrainCircuit,
    description:
      "RAG systems, LLM workflows, AI copilots, semantic search, and production-ready model integrations.",
  },
  {
    title: "Full Stack Web Development",
    icon: Layers3,
    description:
      "Responsive Next.js and React products backed by clean APIs, databases, auth, and dashboards.",
  },
  {
    title: "Backend API Development",
    icon: Server,
    description:
      "FastAPI, Django, and Flask services with validation, caching, background jobs, and observability hooks.",
  },
  {
    title: "Mobile App Development",
    icon: Smartphone,
    description:
      "React Native apps with API integrations, authentication, offline-aware flows, and polished UX.",
  },
  {
    title: "Automation Solutions",
    icon: Workflow,
    description:
      "Business process automation, scraping workflows, reporting pipelines, and internal tools.",
  },
  {
    title: "Cloud Deployment",
    icon: Cloud,
    description:
      "Dockerized deployments, CI/CD setup, environment configuration, and GCP-ready architecture.",
  },
];

export const projectCategories = [
  "All",
  "AI Applications",
  "Web Applications",
  "Websites",
  "Mobile Applications",
  "Backend APIs",
  "Machine Learning",
  "Computer Vision",
  "Open Source Projects",
];

export const projects = [
  {
    title: "AI Customer Support Chatbot",
    category: "AI Applications",
    description:
      "A smart chatbot experience built to answer user questions, guide visitors through services, collect leads, and support business workflows with AI-assisted conversations.",
    technologies: ["Python", "FastAPI", "LangChain", "React", "OpenAI"],
    features: ["Natural language chat", "Lead capture", "Conversation memory", "Admin-ready response flow"],
    architecture: "React chat interface connected to a FastAPI backend with LLM orchestration, prompt handling, and structured response logic.",
    challenges: "Keeping responses useful, short, and business-focused while maintaining a smooth chat experience.",
    achievements: "Created a reusable chatbot foundation for websites, service businesses, and internal support use cases.",
  },
  {
    title: "AI Document Storage System",
    category: "AI Applications",
    description:
      "An AI-powered document storage and retrieval platform where users can upload files, organize knowledge, and ask questions against stored content.",
    technologies: ["Python", "FastAPI", "LangChain", "PostgreSQL", "Vector Search"],
    features: ["Document uploads", "Semantic search", "Question answering", "Secure storage flow"],
    architecture: "FastAPI document pipeline with metadata storage, embedding generation, vector retrieval, and AI answer generation.",
    challenges: "Designing a reliable flow for file ingestion, chunking, retrieval accuracy, and clear source-aware answers.",
    achievements: "Built a practical AI knowledge-base pattern for teams that need searchable document intelligence.",
  },
  {
    title: "Business Website Development",
    category: "Websites",
    description:
      "Modern responsive websites for businesses, portfolios, service providers, and personal brands with clean layouts, SEO structure, and strong mobile performance.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "SEO"],
    features: ["Responsive pages", "Contact sections", "SEO metadata", "Fast loading UI"],
    architecture: "Static-first Next.js pages with reusable components, optimized assets, structured sections, and deployment-ready routing.",
    challenges: "Creating websites that look professional, load quickly, and communicate value clearly on every screen size.",
    achievements: "Delivered polished website foundations suitable for client presentation, lead generation, and recruiter visibility.",
  },
  {
    title: "High-Converting Landing Pages",
    category: "Websites",
    description:
      "Focused landing pages for products, services, campaigns, and freelance offers designed to explain value quickly and guide users toward action.",
    technologies: ["Next.js", "React", "Tailwind CSS", "Analytics", "Forms"],
    features: ["Hero sections", "CTA flows", "Feature blocks", "Lead forms"],
    architecture: "Component-based page structure with reusable sections for offers, benefits, testimonials, FAQ, and conversion-focused calls to action.",
    challenges: "Balancing visual appeal with clarity, performance, and a focused conversion path.",
    achievements: "Created landing page systems that are easy to customize for different offers and industries.",
  },
  {
    title: "Mobile App Interfaces",
    category: "Mobile Applications",
    description:
      "Mobile application screens and app experiences for service workflows, dashboards, ordering flows, and user account features.",
    technologies: ["React Native", "JavaScript", "REST APIs", "Authentication", "MongoDB"],
    features: ["Mobile-first UI", "API integration", "Login flows", "Reusable screens"],
    architecture: "React Native frontend connected to backend APIs with authentication, state handling, and reusable screen components.",
    challenges: "Designing small-screen flows that stay simple, fast, and comfortable for repeated use.",
    achievements: "Built mobile-ready experiences that can grow into full Android and iOS applications.",
  },
  {
    title: "Backend API Systems",
    category: "Backend APIs",
    description:
      "Secure and scalable backend APIs for web apps, mobile apps, dashboards, automation tools, and AI-powered products.",
    technologies: ["Python", "FastAPI", "Django", "PostgreSQL", "Docker"],
    features: ["REST endpoints", "Authentication", "Database models", "Deployment-ready structure"],
    architecture: "Layered backend services with routing, validation, business logic, database integration, and environment-based configuration.",
    challenges: "Keeping APIs maintainable, secure, and easy to connect with multiple frontend clients.",
    achievements: "Created reusable backend patterns for faster delivery across web, mobile, and AI projects.",
  },
];

export const experience = [
  {
    company: "Independent / Freelance",
    role: "Python & AI Developer",
    period: "2024 - Present",
    responsibilities: [
      "Build AI-assisted web products, backend APIs, automation tools, and full-stack prototypes.",
      "Translate client requirements into scoped milestones, technical architecture, and deployable releases.",
      "Implement REST APIs, authentication, dashboards, and LLM-powered workflows.",
    ],
    technologies: ["Python", "FastAPI", "Django", "React", "Next.js", "LangChain", "Docker"],
    achievements: ["Delivered production-minded MVPs", "Improved delivery speed with reusable starters"],
  },
  {
    company: "Project-Based Learning & Open Source",
    role: "Full-Stack Developer",
    period: "2022 - 2024",
    responsibilities: [
      "Created portfolio projects across web apps, APIs, AI prototypes, and mobile experiences.",
      "Practiced clean architecture, version control, deployment workflows, and documentation.",
    ],
    technologies: ["React", "PostgreSQL", "MongoDB", "Machine Learning", "GitHub"],
    achievements: ["Built a broad foundation across modern product development"],
  },
];

export const education = [
  {
    school: "Computer Science & Software Engineering",
    credential: "Professional learning path",
    period: "Ongoing",
    details: "Focused on backend engineering, cloud deployment, AI applications, and product delivery.",
  },
];

export const certifications = [
  { name: "Python Development", organization: "Professional Training", date: "2024", link: "#" },
  { name: "Machine Learning Foundations", organization: "Online Certification", date: "2024", link: "#" },
  { name: "Google Cloud Fundamentals", organization: "Google Cloud", date: "2025", link: "#" },
  { name: "Full Stack Web Development", organization: "Project-Based Program", date: "2025", link: "#" },
];

export const strengths = [
  "Turning fuzzy product ideas into scoped, buildable milestones",
  "Designing clean APIs and practical database models",
  "Shipping polished interfaces that work well on mobile and desktop",
  "Connecting AI workflows to real business processes",
  "Communicating clearly with clients, recruiters, and technical teams",
];

export const process = [
  "Discovery and project fit",
  "Scope, timeline, and architecture",
  "Design and prototype",
  "Iterative development",
  "Testing, deployment, and handover",
  "Maintenance and growth support",
];

export const industries = ["SaaS", "Education", "E-commerce", "Healthcare", "Logistics", "Creator tools", "Internal operations"];

export const faqs = [
  {
    question: "Can you build an MVP from scratch?",
    answer: "Yes. I can help define scope, design the architecture, build the product, deploy it, and prepare it for iteration.",
  },
  {
    question: "Do you work with existing teams?",
    answer: "Yes. I can contribute to backend, frontend, AI integration, automation, or debugging work inside an existing workflow.",
  },
  {
    question: "What project sizes are a good fit?",
    answer: "Small to medium builds, prototypes, AI integrations, internal tools, API services, and focused feature delivery are ideal.",
  },
  {
    question: "Can you maintain projects after launch?",
    answer: "Yes. I offer maintenance, monitoring support, bug fixes, feature additions, and deployment improvements.",
  },
];

export const testimonials = [
  {
    quote:
      "Manokaran thinks through the product, not just the code. The delivery was organized, clear, and easy to review.",
    name: "Future Client",
    role: "Startup Founder",
  },
  {
    quote:
      "Strong backend instincts, practical AI implementation, and a calm communication style throughout the project.",
    name: "Project Collaborator",
    role: "Product Lead",
  },
];

export const blogs = [
  {
    title: "How I Structure FastAPI Projects for Client Work",
    tag: "Backend",
    date: "2026-06-10",
    excerpt: "A practical architecture for routers, services, settings, validation, and deployment-ready APIs.",
  },
  {
    title: "Building Useful LLM Apps Without Overcomplicating Them",
    tag: "AI",
    date: "2026-05-21",
    excerpt: "Patterns for retrieval, guardrails, feedback loops, and user experience in AI applications.",
  },
  {
    title: "A Portfolio That Works for Recruiters and Clients",
    tag: "Career",
    date: "2026-04-18",
    excerpt: "How to present skills, services, proof, and project depth without making the site feel crowded.",
  },
];

export const githubShowcase = [
  { label: "Featured Repositories", value: "12", icon: Code2 },
  { label: "Recent API Builds", value: "8", icon: Server },
  { label: "Most Used Language", value: "Python", icon: Bot },
  { label: "Cloud-Ready Projects", value: "6", icon: Cloud },
];

export const techHighlights = [
  { label: "AI & LLMs", icon: BrainCircuit },
  { label: "Backend APIs", icon: Server },
  { label: "Full Stack Web", icon: Globe2 },
  { label: "Data Systems", icon: Database },
  { label: "Security", icon: LockKeyhole },
  { label: "Cloud", icon: Cloud },
];

export const achievements = [
  { title: "Production-minded MVP delivery", icon: Rocket },
  { title: "Reusable backend architecture", icon: ShieldCheck },
  { title: "AI workflow implementation", icon: MessageSquareText },
  { title: "Continuous technical learning", icon: GraduationCap },
];
