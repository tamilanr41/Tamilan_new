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
    title: "Job Portal",
    description: "Full-stack job portal with real-time application tracking, resume parsing, and advanced search filters.",
    image: project1,
    tech: ["React", "Spring Boot", "MySQL"],
    category: "Full Stack",
    demo: "#",
    github: "#",
  },
  {
    title: "E-Commerce Dress Shop",
    description: "Mobile-first e-commerce platform with seamless animations, secure payments, and one-tap checkout experience.",
    image: project2,
    tech: ["React Native", "Express", "MongoDB"],
    category: "Mobile",
    demo: "#",
    github: "#",
  },
  {
    title: "Razor Pay - Payment App",
    description: "Secure payment gateway integration with UPI, card payments, and real-time transaction tracking.",
    image: project3,
    tech: ["React", "Node.js", "Razorpay API"],
    category: "Fintech",
    demo: "#",
    github: "#",
  },
  {
    title: "Shopify Clone",
    description: "E-commerce platform with product management, cart functionality, and order tracking system.",
    image: project4,
    tech: ["React", "Node.js", "MongoDB"],
    category: "Full Stack",
    demo: "#",
    github: "#",
  },
];

export const timeline = [
  {
    year: "2026 — Present",
    title: "Full Stack Developer",
    org: "Freelance & Open Source",
    description: "Building high-performance web apps with React, Node.js and the MERN stack. Shipping pixel-perfect, animated interfaces.",
  },
  {
    year: "2024",
    title: "B.Tech Information Technology",
    org: "Excel Engineering College",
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