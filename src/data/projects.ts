/**
 * Buckets used by the Featured Projects filter row. Each project lists the
 * categories it belongs to so a single filter can drive both grids.
 */
export type ProjectCategory =
  | "AI"
  | "Full-Stack"
  | "Data"
  | "Systems"
  | "Backend";

/** Filter chip order — "All" is the default/reset state. */
export const projectFilters = [
  "All",
  "AI",
  "Full-Stack",
  "Data",
  "Systems",
  "Backend",
] as const;

export type ProjectFilter = (typeof projectFilters)[number];

export type CaseStudy = {
  problem: string;
  solution: string;
  features: string[];
  challenge: string;
  impact: string;
  learned: string;
  future: string[];
};

export type FeaturedProject = {
  slug: string;
  title: string;
  description: string;
  dates: string;
  tags: string[];
  /** Filter buckets this project matches */
  categories: ProjectCategory[];
  tech: string[];
  bullets: string[];
  icon: "sparkles" | "activity";
  thumbGradient: string;
  thumbHeadline: string;
  thumbSub: string;
  githubUrl: string;
  /** Set when a live demo exists — otherwise the card shows "Demo coming soon" */
  demoUrl?: string;
  caseStudy: CaseStudy;
};

export type MiniProject = {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  tags: string[];
  /** Filter buckets this project matches */
  categories: ProjectCategory[];
  icon: "utensils" | "clipboard" | "car" | "cpu" | "terminal" | "radar";
  githubUrl: string;
};

/**
 * True when a project should show for the given filter.
 * "All" matches everything; otherwise the filter must be one of the
 * project's categories.
 */
export function matchesFilter(
  project: { categories: ProjectCategory[] },
  filter: ProjectFilter
): boolean {
  return filter === "All" || project.categories.includes(filter);
}

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "creators-hub",
    title: "Creator's Hub",
    description:
      "AI-powered video analysis platform that turns a YouTube URL into an explainable scorecard and saved report for creators.",
    dates: "May 2026 – Present",
    tags: ["AI", "Full-Stack", "Product"],
    categories: ["AI", "Full-Stack", "Backend"],
    tech: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Gemini API",
      "YouTube Data API",
      "Vercel",
    ],
    bullets: [
      "Built end-to-end video analysis flow from YouTube URL to transcript feedback, saved report, and scorecard.",
      "Engineered 6-category scoring engine with bounded Gemini inputs, confidence checks, and explainable signals.",
      "Moved report storage from localStorage to Supabase Postgres, persisting JSONB scorecards and score metadata.",
      "Implemented 5 server API routes for YouTube, Gemini, and reports, securing keys and standardizing errors.",
    ],
    icon: "sparkles",
    thumbGradient: "from-forest-900 via-forest-800 to-forest-600",
    thumbHeadline: "Your creator HQ",
    thumbSub: "Analyze • Score • Improve",
    githubUrl: "https://github.com/sherpan26/creators-hub",
    caseStudy: {
      problem:
        "Creators get raw view counts from analytics dashboards, but little actionable feedback on individual videos. Reviewing content manually is slow, subjective, and hard to compare across uploads.",
      solution:
        "An end-to-end analysis flow: paste a YouTube URL, and the app fetches the video data, runs the transcript through an AI scoring engine, and produces a saved report with a six-category scorecard the creator can revisit and compare.",
      features: [
        "One-step flow from YouTube URL to transcript feedback, saved report, and scorecard",
        "6-category scoring engine with explainable signals behind every score",
        "Bounded Gemini inputs and confidence checks to keep AI output trustworthy",
        "Persistent reports in Supabase Postgres with JSONB scorecards and score metadata",
        "5 server API routes wrapping YouTube, Gemini, and report storage, with secured keys and standardized error handling",
      ],
      challenge:
        "Making AI scoring trustworthy rather than a black box: bounding what gets sent to Gemini, adding confidence checks on responses, and surfacing the explainable signals behind each category score.",
      impact:
        "Turns a raw video link into a structured, comparable scorecard a creator can act on — and after migrating storage from localStorage to Supabase, reports persist across sessions and devices.",
      learned:
        "Designing AI features with guardrails, modeling JSONB report data in Postgres, and structuring Next.js server routes around multiple third-party APIs.",
      future: [
        "Hosted live demo",
        "Channel-level trends across saved reports",
        "More scoring categories and creator-defined goals",
      ],
    },
  },
  {
    slug: "tweet-pulse",
    title: "Real-Time Twitter Sentiment Tracker",
    description:
      "Streaming sentiment pipeline that scores tweets in real time and visualizes shifts in a live dashboard.",
    dates: "Jun 2025 – Jul 2025",
    tags: ["Data Engineering", "Streaming", "NLP"],
    categories: ["Data", "Backend"],
    tech: ["Python", "FastAPI", "Kafka", "MongoDB", "Streamlit"],
    bullets: [
      "Built a sentiment pipeline using Kafka and FastAPI, processing 150+ tweets per session and visualizing results in Streamlit.",
      "Implemented 3-class and compound sentiment scoring.",
      "Stored text, timestamp, metadata, and scores in MongoDB for filtering and analysis.",
    ],
    icon: "activity",
    thumbGradient: "from-forest-950 via-ink to-forest-800",
    thumbHeadline: "Signal from the noise",
    thumbSub: "Stream • Score • Visualize",
    githubUrl: "https://github.com/sherpan26/tweet-pulse",
    caseStudy: {
      problem:
        "Sentiment around a topic shifts minute to minute. Batch analysis misses the movement, and reading streams manually doesn't scale past a handful of tweets.",
      solution:
        "An event-driven pipeline: tweets flow through Kafka into a FastAPI scoring service, get classified with 3-class and compound sentiment scores, land in MongoDB, and surface in a live Streamlit dashboard.",
      features: [
        "Kafka-backed streaming ingestion processing 150+ tweets per session",
        "3-class and compound sentiment scoring",
        "MongoDB persistence of text, timestamp, metadata, and scores",
        "Streamlit dashboard for live visualization, filtering, and analysis",
      ],
      challenge:
        "Coordinating a multi-service streaming system — producer, broker, scoring API, storage, and dashboard — so messages flow reliably end to end without dropping or double-processing records.",
      impact:
        "Live visibility into how sentiment moves during a session, with every scored tweet stored for later filtering and analysis instead of disappearing with the stream.",
      learned:
        "Event-driven architecture with Kafka, designing document schemas for streaming records in MongoDB, and packaging ML scoring behind a FastAPI service.",
      future: [
        "Hosted demo deployment",
        "Richer NLP models for sarcasm and context",
        "Alerting on sudden sentiment spikes",
      ],
    },
  },
];

/**
 * Compact cards for the "More Projects" grid.
 * Tech lists are intentionally short — tune them to match each repo.
 */
export const miniProjects: MiniProject[] = [
  {
    slug: "ai-meal-planner",
    title: "AI Dining Hall Meal Planner",
    description:
      "AI-powered meal recommendations from dining hall menus, preferences, and nutrition goals.",
    tech: ["Python", "Flask", "React", "Gemini API"],
    tags: ["AI", "Full-Stack"],
    categories: ["AI", "Full-Stack"],
    icon: "utensils",
    githubUrl: "https://github.com/sherpan26/AI-Dining-Hall-Meal-Planner",
  },
  {
    slug: "clearformassist",
    title: "ClearFormAssist",
    description:
      "Assistant that helps people work through complex forms more clearly.",
    tech: ["AI", "Automation"],
    tags: ["AI Tool"],
    categories: ["AI"],
    icon: "clipboard",
    githubUrl: "https://github.com/sherpan26/ClearFormAssist-",
  },
  {
    slug: "memoryforge-allocator",
    title: "MemoryForge Allocator",
    description:
      "Custom memory allocator built from scratch, managing allocation and freeing by hand.",
    tech: ["C", "Systems"],
    tags: ["Systems"],
    categories: ["Systems"],
    icon: "cpu",
    githubUrl: "https://github.com/sherpan26/MemoryForge_Allocator",
  },
  {
    slug: "custom-unix-shell",
    title: "Custom Unix Shell in C",
    description:
      "Unix shell implemented in C with command parsing and process control.",
    tech: ["C", "Linux"],
    tags: ["Systems"],
    categories: ["Systems"],
    icon: "terminal",
    githubUrl: "https://github.com/sherpan26/Custom-Unix-Shell-in-C",
  },
  {
    slug: "anomaly-detection",
    title: "Anomaly Detection",
    description:
      "Time-series anomaly detection experiments on sensor-style data.",
    tech: ["Python", "Pandas"],
    tags: ["ML", "Data"],
    categories: ["Data"],
    icon: "radar",
    githubUrl: "https://github.com/sherpan26/AnomalyDetection",
  },
];
