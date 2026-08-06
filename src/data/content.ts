import type { Project, SkillCategory } from "@/types/portfolio";

export const personalInfo = {
  name: "Aston Rodriguez",
  initials: "AR",
  role: "Data Scientist & ML Engineer",
  location: "Karnataka, India",
  email: "astonajoy77@gmail.com",
  github: "https://github.com/ashhcowork77",
  linkedin: "https://linkedin.com/in/astonrodriguez",
  education: [
    { degree: "M.Sc. Data Science", institution: "Kristu Jayanti College", year: "In progress" },
    { degree: "Bachelor of Computer Applications", institution: "Rosary College", year: "2025 · 81%" },
  ],
};

export const projects: Project[] = [
  {
    id: 1,
    title: "Northline Realty",
    description: "A full-stack property platform and lead engine with listings, buyer matching, saved properties, agent profiles, analytics, and a Payload CMS backend.",
    tags: ["Next.js", "Payload CMS", "PostgreSQL", "Product Engineering"],
    year: "2026",
    image: "/projects/northline-realty.png",
    repoUrl: "https://github.com/ashhcowork77/task2",
    status: "Repository",
  },
  {
    id: 2,
    title: "Apprends",
    description: "A calm French-learning product built around contextual sentence mining, SM-2 spaced repetition, progress tracking, and AI-generated pronunciation.",
    tags: ["Next.js", "TypeScript", "SM-2", "ElevenLabs"],
    year: "2026",
    image: "/projects/apprends.png",
    repoUrl: "https://github.com/ashh0413/langapp",
    status: "Repository",
  },
  {
    id: 3,
    title: "Hospedaria Venite",
    description: "A performance-focused editorial site for a 70-year-old Goan-Portuguese café, with responsive imagery, structured content, and a lightweight booking journey.",
    tags: ["Astro", "Tailwind CSS", "Content Design", "Performance"],
    year: "2026",
    image: "/projects/hospedaria-venite.jpg",
    repoUrl: "https://github.com/ashh0413/hospedaria-venite",
    status: "Repository",
  },
  {
    id: 4,
    title: "3D DAIC",
    description: "A high-impact product website for 3D printing and CAD services, featuring an interactive WebGL product scene and a streamlined quote flow.",
    tags: ["Next.js", "React Three Fiber", "Three.js", "Framer Motion"],
    year: "2026",
    image: "/projects/3d-daic.png",
    repoUrl: "https://github.com/ashh0413/3ddaic-website",
    status: "Repository",
  },
  {
    id: 5,
    title: "Malaika Flipbook",
    description: "An immersive digital storybook with realistic 3D page turns, drag and swipe navigation, audio, fullscreen mode, and responsive reading layouts.",
    tags: ["JavaScript", "CSS 3D", "Web Audio", "Interaction Design"],
    year: "2026",
    image: "/projects/malaika-flipbook.png",
    demoUrl: "https://malaika.vercel.app",
    status: "Live",
  },
  {
    id: 6,
    title: "Shaxtti Bar & Kitchen",
    description: "A cinematic multi-page hospitality experience with a cocktail story, events, gallery, mobile-first navigation, and a WhatsApp reservation funnel.",
    tags: ["HTML", "CSS", "JavaScript", "Conversion UX"],
    year: "2026",
    image: "/projects/shaxtti.png",
    repoUrl: "https://github.com/ashh0413/shxtti",
    status: "Repository",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Machine Learning & AI",
    description: "Predictive modelling, feature engineering, evaluation, and intelligent product features.",
    skills: ["Python", "Scikit-learn", "XGBoost", "TensorFlow", "Pandas", "NumPy"],
  },
  {
    title: "Data Systems & Analytics",
    description: "Turning raw information into useful decisions through analysis, reporting, and clear visual communication.",
    skills: ["SQL", "Power BI", "Excel", "Matplotlib", "Seaborn", "Plotly"],
  },
  {
    title: "Product Engineering",
    description: "Building complete, responsive products from interface to data layer and deployment-ready architecture.",
    skills: ["Next.js", "React", "TypeScript", "Astro", "PostgreSQL", "Payload CMS"],
  },
  {
    title: "Tools & Delivery",
    description: "A practical workflow for experimentation, version control, performance, and maintainable delivery.",
    skills: ["Git", "GitHub", "Jupyter", "Docker", "Linux", "Vercel"],
  },
];
