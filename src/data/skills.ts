export type SkillCategory = {
  id: string;
  title: string;
  blurb: string;
  icon: "code" | "blocks" | "wrench" | "brain";
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    blurb: "From enterprise Java to systems-level C.",
    icon: "code",
    skills: ["Java", "Python", "SQL", "JavaScript", "TypeScript", "Bash", "C", "C++"],
  },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    blurb: "Building services and interfaces that hold up under real use.",
    icon: "blocks",
    skills: ["Spring Boot", "React", "FastAPI", "Redis", "PostgreSQL", "REST APIs"],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    blurb: "Shipping with confidence, from commit to deploy.",
    icon: "wrench",
    skills: ["Git", "Docker", "Linux", "AWS", "Kafka", "GitHub Actions"],
  },
  {
    id: "data-ai-testing",
    title: "Data, AI & Testing",
    blurb: "Practical AI features, grounded in data and verified by tests.",
    icon: "brain",
    skills: [
      "MongoDB",
      "Supabase",
      "Vercel",
      "JUnit",
      "pytest",
      "Pandas",
      "Gemini API",
      "YouTube Data API",
    ],
  },
];
