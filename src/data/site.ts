/**
 * Global site/profile info. Edit links and contact details here —
 * every section reads from this file.
 */
export const site = {
  name: "Nima Sherpa",
  initials: "NS",
  role: "Software Engineer • Rutgers CS Student • AI + Full-Stack Builder",
  tagline: "Growing ideas into reliable software.",
  /** Short brand line shown on the hero media frame */
  heroCaption: "AI + Full-Stack Builder",
  intro:
    "I'm a Rutgers Computer Science student building practical software across backend systems, AI-powered tools, data pipelines, and clean user experiences. I care about shipping useful products, learning fast, and turning real problems into reliable systems.",
  location: "Jersey City, NJ",
  education: {
    school: "Rutgers University, New Brunswick",
    degree: "B.S. in Computer Science",
    gpa: "3.8/4.0",
  },
  email: "nima.sherpa.tech1@gmail.com",
  linkedin: "https://linkedin.com/in/nima-sherpa",
  linkedinLabel: "linkedin.com/in/nima-sherpa",
  github: "https://github.com/sherpan26",
  githubLabel: "github.com/sherpan26",
  resumeUrl: "/resume.pdf",
} as const;

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "updates", label: "Updates" },
  { id: "connect", label: "Connect" },
] as const;

export type SectionId = (typeof navLinks)[number]["id"];
