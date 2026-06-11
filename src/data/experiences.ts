export type Experience = {
  id: string;
  role: string;
  organization: string;
  dates: string;
  location: string;
  /** Shows an "Incoming" badge for offers that haven't started yet */
  status?: "incoming";
  icon: "code" | "leaf" | "users" | "graduation";
  bullets: string[];
  tech: string[];
};

export const experiences: Experience[] = [
  {
    id: "fiserv",
    role: "Java Developer Intern",
    organization: "Fiserv",
    dates: "Jun 2026 – Aug 2026",
    location: "Berkley Heights, NJ",
    status: "incoming",
    icon: "code",
    bullets: [
      "Incoming Java Developer Intern at Fiserv focused on enterprise software engineering and financial technology systems.",
      "Preparing to contribute to backend development, testing, debugging, and production engineering workflows.",
      "Building strong foundations in Java, Spring Boot, REST APIs, SQL, and scalable software development.",
    ],
    tech: ["Java", "Spring Boot", "REST APIs", "SQL", "Git"],
  },
  {
    id: "agriai",
    role: "Software Engineering Intern",
    organization: "AgriAI Technologies, Inc.",
    dates: "May 2025 – Aug 2025",
    location: "Piscataway, NJ",
    icon: "leaf",
    bullets: [
      "Architected anomaly scoring for 5 soil sensors using STL detrending, rolling-window features, and Isolation Forest in reusable Python modules, reducing false positives by 30% across 110K+ time-series records.",
      "Automated evaluation with proxy labels and threshold sweeps, improving precision from 0.62 to 0.75 while standardizing precision, recall, FPR reporting, and experiment comparisons across runs.",
      "Optimized pipeline execution time by 40% through multiprocessing, reducing batch latency from 500ms to 200ms.",
    ],
    tech: [
      "Python",
      "Time-Series Analysis",
      "Isolation Forest",
      "Multiprocessing",
      "Data Pipelines",
    ],
  },
  {
    id: "evergreeneers",
    role: "Lead Software Engineering Extern",
    organization: "EvergreenEERS",
    dates: "Sep 2024 – Dec 2024",
    location: "Remote",
    icon: "users",
    bullets: [
      "Led a team of 6 as technical lead, reviewing pull requests, enforcing code quality, and approving all code merges.",
      "Built a data pipeline to process 150K solar records and speed investor ROI analysis through parallel streams.",
      "Developed JUnit and pytest test suites, reducing manual validation time by 40% across investor reporting outputs.",
    ],
    tech: ["Python", "Java", "JUnit", "pytest", "Data Pipelines", "Parallel Streams"],
  },
  {
    id: "rutgers-ta",
    role: "Data Structures Teaching Assistant",
    organization: "Rutgers Department of Computer Science",
    dates: "Jan 2025 – May 2026",
    location: "New Brunswick, NJ",
    icon: "graduation",
    bullets: [
      "Mentored 200+ students in data structures, algorithms, debugging, tradeoffs, and time complexity.",
      "Evaluated 1,000+ student exams across sections using standardized rubrics.",
      "Helped students strengthen programming fundamentals through clear technical communication and support.",
    ],
    tech: ["Java", "Data Structures", "Algorithms", "Debugging", "Mentorship"],
  },
];
