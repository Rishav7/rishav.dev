export const profile = {
  name: "Rishav Raj",
  role: "Senior Software Engineer",
  place: "Bengaluru",
  headline: "I architect systems that don’t slow down.",
  summary:
    "5+ years building scalable web applications with React, TypeScript, Next.js, Node.js, Express and MongoDB, including React Flow workflow builders, REST APIs and frontend performance work, plus Generative AI (GenAI) integrations using LLMs, Retrieval-Augmented Generation (RAG) and Model Context Protocol (MCP).",
  email: "rajrishav381.rr@gmail.com",
  phone: "+91 72592 32381",
  linkedin: "https://linkedin.com/in/rishavraj1706",
  github: "https://github.com/Rishav7",
  resume: "/resume.pdf",
  education: "B.Tech CSE, Dayananda Sagar University, Bengaluru, 2017–2021",
  certifications: [
    "React – The Complete Guide (Udemy)",
    "MERN Stack Full Course (Udemy)",
  ],
};
export const metrics = [
  { value: "+40%", label: "Contribution to conversion lift" },
  { value: "-90%", label: "Manual workflow effort" },
  { value: "5+", label: "Years of experience" },
];
export const experience = [
  {
    company: "LTM (LTIMindtree)",
    role: "Senior Software Engineer",
    dates: "Nov 2024 – Present",
    points: [
      "Built enterprise workflow builders with React 18 and React Flow for complex business automation pipelines.",
      "Engineered custom nodes, edge behaviors, validation logic and workflow controls.",
      "Cut unnecessary re-renders on complex graphs with React.memo, useMemo and useCallback.",
      "Integrated REST APIs with backend engineers, covering data flow, validation, loading and error states.",
      "Contributed to AI-enabled workflow integrations using Retrieval-Augmented Generation (RAG) and Model Context Protocol (MCP).",
    ],
  },
  {
    company: "Cognizant",
    role: "Software Engineer",
    dates: "Jul 2023 – Oct 2024",
    points: [
      "Built accessible, reusable React components for applications serving thousands of users.",
      "Developed Node.js/Express APIs with pagination, caching, validation and query optimization.",
      "Managed global and async state with Redux Toolkit.",
      "Applied code splitting and lazy loading; added Jest and React Testing Library tests.",
    ],
  },
  {
    company: "Cognizant",
    role: "Program Analyst, Full Stack Developer",
    dates: "Jul 2022 – Jul 2023",
    points: [
      "Implemented authentication and sessions with JWT, HTTP-only cookies and Node.js middleware.",
      "Led resolution of critical production incidents.",
      "Migrated legacy modules to React Hooks and reusable patterns.",
    ],
  },
  {
    company: "Cognizant",
    role: "Program Analyst Trainee, Frontend Developer",
    dates: "Aug 2021 – Jun 2022",
    points: [
      "Rebuilt a customer portal, contributing to 40% higher conversion and 25% lower bounce rate.",
      "Built survey management that cut manual effort by 90%, saving 15+ hours a week.",
      "Turned Figma designs into responsive, accessible React interfaces.",
    ],
  },
];
export const projects = [
  {
    name: "Enterprise workflow builder",
    problem:
      "Teams need to design multi-step business automation visually, and large graphs must stay responsive.",
    architecture:
      "React Flow canvas with custom nodes and edges, validation logic, custom Hooks and memoized rendering.",
    stack: ["React 18", "React Flow", "REST APIs"],
    link: null as string | null,
  },
  {
    name: "eCommerce platform",
    problem:
      "Selling online needs secure sessions, role-based permissions and reliable order handling.",
    architecture:
      "React and Redux Toolkit client, Express API, MongoDB, PayPal payments, JWT with refresh token rotation.",
    stack: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "MongoDB",
      "PayPal API",
    ],
    link: "https://github.com/Rishav7",
  },
  {
    name: "Streaming platform UI",
    problem:
      "A streaming frontend needs simple sign-in and live data on any screen size.",
    architecture:
      "Modular React components, Google OAuth through Firebase, real-time database.",
    stack: ["React", "Firebase", "HTML5/CSS3"],
    link: "https://github.com/Rishav7",
  },
];
export const skills = [
  {
    group: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "React Flow",
      "Redux Toolkit",
      "React Router",
      "Material UI",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    group: "Backend and data",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "OAuth 2.0",
      "SQL",
      "PostgreSQL",
      "MongoDB",
      "Prisma",
      "Mongoose",
      "Firebase",
    ],
  },
  {
    group: "Generative AI",
    items: [
      "Generative AI (GenAI)",
      "Large Language Models (LLMs)",
      "Retrieval-Augmented Generation (RAG)",
      "Model Context Protocol (MCP)",
      "AI Agents",
      "AI Integration",
    ],
  },
  {
    group: "Cloud and DevOps",
    items: [
      "Azure Functions",
      "Azure DevOps",
      "GitHub Actions",
      "CI/CD",
      "Vercel",
      "Heroku",
    ],
  },
  {
    group: "Testing and tools",
    items: [
      "Jest",
      "React Testing Library",
      "Git",
      "GitLab",
      "Postman",
      "JIRA",
      "Figma",
    ],
  },
];
