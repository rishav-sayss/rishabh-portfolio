import type { Project, SkillCategory, TimelineItem, SocialLink } from "../types";

export const personalInfo = {
  name: "Rishabh Shrivas",
  role: "Frontend Developer",
  tagline: "Building modern, scalable, and user-focused web experiences.",
  email: "rishavsrhivas24@gmail.com",
  phone: "+91 7089535098",
  summary:
    "Frontend Developer and Computer Science student with hands-on experience building full-stack web applications using React.js, Node.js, Express.js, and MongoDB. Skilled in responsive UI development, REST APIs, authentication systems, and scalable web applications.",
};

export const socialLinks: SocialLink[] = [
  { label: "GitHub", url: "https://github.com/", icon: "github" },
  { label: "LinkedIn", url: "https://linkedin.com/in/", icon: "linkedin" },
  { label: "Email", url: "mailto:rishavsrhivas24@gmail.com", icon: "mail" },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    icon: "monitor",
    skills: [
      { name: "React.js", level: 90 },
      { name: "TypeScript", level: 75 },
      { name: "Tailwind CSS", level: 88 },
      { name: "HTML5 / CSS3", level: 92 },
      { name: "Vite", level: 78 },
      { name: "SCSS", level: 72 },
    ],
  },
  {
    category: "Backend",
    icon: "server",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 85 },
      { name: "MongoDB", level: 80 },
      { name: "REST APIs", level: 88 },
      { name: "JWT Auth", level: 82 },
      { name: "Socket.io", level: 70 },
    ],
  },
  {
    category: "DevOps",
    icon: "git-branch",
    skills: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 88 },
      { name: "OAuth 2.0", level: 78 },
      { name: "LangChain", level: 65 },
      { name: "Cloudinary", level: 72 },
      { name: "Razorpay", level: 70 },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "miniperplx",
    title: "MiniPerplx",
    description: "AI-powered knowledge discovery platform with real-time streaming.",
    longDescription:
      "A MERN-based AI chat platform featuring real-time streaming powered by Google Generative AI. Built with 10+ secure REST APIs, JWT authentication, and Google OAuth 2.0 for seamless and secure user experiences.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "LangChain", "JWT"],
    githubUrl: "https://github.com/",
    liveUrl: "#",
    imageUrl: "/project-miniperplx.svg",
    featured: true,
  },
  {
    id: "ai-battle-arena",
    title: "AI Battle Arena",
    description: "Competitive platform for real-time LLM vs LLM comparisons.",
    longDescription:
      "An innovative platform enabling real-time comparisons across multiple large language models side by side. Built with TypeScript and Vite, featuring Google and GitHub OAuth authentication for a smooth developer experience.",
    techStack: ["Node.js", "TypeScript", "Vite", "SCSS", "OAuth 2.0"],
    githubUrl: "https://github.com/",
    liveUrl: "#",
    imageUrl: "/project-arena.svg",
    featured: true,
  },
  {
    id: "snitch",
    title: "Snitch",
    description: "Full-stack fashion e-commerce with cart, payments, and browsing.",
    longDescription:
      "A complete fashion e-commerce platform with user authentication, shopping cart, Razorpay payment gateway, and Cloudinary image management. Features responsive UI with filtering and category-based product browsing.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Razorpay"],
    githubUrl: "https://github.com/",
    liveUrl: "#",
    imageUrl: "/project-snitch.svg",
    featured: true,
  },
];

export const timeline: TimelineItem[] = [
  {
    id: "cohort",
    year: "2025 – Present",
    title: "2.0 Job Ready AI Powered Cohort",
    organization: "Sheryians Coding School",
    description:
      "Intensive full-stack web development bootcamp covering modern JavaScript, React, Node.js, and AI-powered tooling for production-ready applications.",
    type: "certification",
  },
  {
    id: "snitch-project",
    year: "2025",
    title: "Built Snitch – E-Commerce Platform",
    organization: "Personal Project",
    description:
      "Developed a full-stack fashion e-commerce app with Razorpay payments, Cloudinary uploads, and JWT-secured REST APIs.",
    type: "project",
  },
  {
    id: "arena-project",
    year: "2024",
    title: "Built AI Battle Arena",
    organization: "Personal Project",
    description:
      "Created a competitive LLM comparison platform using TypeScript, Vite, and multi-provider OAuth — exploring frontier AI capabilities.",
    type: "project",
  },
  {
    id: "miniperplx-project",
    year: "2024",
    title: "Built MiniPerplx",
    organization: "Personal Project",
    description:
      "Shipped an AI-powered knowledge discovery tool with LangChain, Google Generative AI streaming, and secure OAuth-backed APIs.",
    type: "project",
  },
  {
    id: "btech",
    year: "2023 – 2027",
    title: "B.Tech in Computer Science & Engineering",
    organization: "Shri Ram Institute of Information Technology",
    description:
      "Pursuing a four-year degree with a current CGPA of 8.1/10, building a strong foundation in algorithms, systems, and modern software engineering.",
    type: "education",
  },
  {
    id: "school",
    year: "2023",
    title: "Class XII",
    organization: "KDS Higher Secondary School",
    description:
      "Completed higher secondary education with 77%, cultivating analytical thinking and a passion for technology.",
    type: "education",
  },
];
