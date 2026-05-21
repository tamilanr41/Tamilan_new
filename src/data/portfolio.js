import project1 from "@/assets/project1.jpg";
import project2 from "@/assets/project2.jpg";
import project3 from "@/assets/project3.jpg";
import project4 from "@/assets/project4.jpg";

export const skills = {
  Frontend: [
    { name: "React", level: 95 },
    { name: "JavaScript", level: 92 },
    { name: "Tailwind CSS", level: 90 },
    { name: "Framer Motion", level: 85 },
  ],
  Backend: [
    { name: "Node.js", level: 88 },
    { name: "Express", level: 85 },
    { name: "REST APIs", level: 90 },
  ],
  Database: [
    { name: "MongoDB", level: 85 },
    { name: "PostgreSQL", level: 78 },
  ],
  Tools: [
    { name: "Git & GitHub", level: 92 },
    { name: "VS Code", level: 95 },
    { name: "Figma", level: 75 },
  ],
};

export const projects = [
  {
    title: "Neon Analytics",
    description: "Real-time data visualization dashboard with cyberpunk aesthetics and live websocket streams.",
    image: project1,
    tech: ["React", "Node.js", "WebSocket", "D3.js"],
    category: "Full Stack",
    demo: "#",
    github: "#",
  },
  {
    title: "Pulse Commerce",
    description: "Mobile-first e-commerce platform with seamless animations and one-tap checkout.",
    image: project2,
    tech: ["React Native", "Express", "MongoDB", "Stripe"],
    category: "Mobile",
    demo: "#",
    github: "#",
  },
  {
    title: "Synth AI Chat",
    description: "AI-powered chat companion with streaming responses and contextual memory.",
    image: project3,
    tech: ["React", "OpenAI", "Node.js", "Redis"],
    category: "AI",
    demo: "#",
    github: "#",
  },
  {
    title: "FlexTrack Fitness",
    description: "Personalized fitness tracking app with workout streaks, charts, and social features.",
    image: project4,
    tech: ["React Native", "Firebase", "Charts"],
    category: "Mobile",
    demo: "#",
    github: "#",
  },
];

export const timeline = [
  {
    year: "2024 — Present",
    title: "Full Stack Developer",
    org: "Freelance & Open Source",
    description: "Building high-performance web apps with React, Node.js and the MERN stack. Shipping pixel-perfect, animated interfaces.",
  },
  {
    year: "2023",
    title: "B.Tech Computer Science",
    org: "University",
    description: "Graduated with a focus on full-stack development, UI engineering, and distributed systems.",
  },
  {
    year: "2022",
    title: "Web Developer Intern",
    org: "Tech Startup",
    description: "Contributed to production React apps, optimized Core Web Vitals, and built reusable component libraries.",
  },
  {
    year: "2021",
    title: "Self-Taught Beginnings",
    org: "JavaScript Universe",
    description: "Fell in love with JavaScript. Built first React apps and discovered the joy of building for the web.",
  },
];
