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
  icon: "sparkles" | "activity" | "utensils";
  /** Which CSS product mockup the card thumbnail renders */
  mockup: "dining" | "scorecard";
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
  icon: "activity" | "cpu" | "terminal" | "radar";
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
    slug: "rutgers-dining-ai",
    title: "Rutgers Dining AI",
    description:
      "AI-powered dining companion that turns Rutgers live dining hall menus into personalized meal recommendations, accurate meal logs, and weekly nutrition insights.",
    dates: "Jun 2026 – Present",
    tags: ["AI", "Full-Stack", "Product"],
    categories: ["AI", "Full-Stack"],
    tech: [
      "Next.js",
      "TypeScript",
      "Gemini API",
      "Nutrislice API",
      "FoodPro",
      "Tailwind",
      "Vercel",
    ],
    bullets: [
      "Built an AI dining companion that recommends Rutgers dining hall meals from live menu data and user nutrition goals.",
      "Integrated Nutrislice menu data with FoodPro fallback to keep recommendations available when one source is missing.",
      "Added remaining-target recommendations that adapt meals to what users already logged that day.",
      "Built saved plate library, portion-adjusted meal logging, calendar history, and weekly insights.",
    ],
    icon: "utensils",
    mockup: "dining",
    thumbGradient: "from-[#2d060e] via-[#6f101f] to-[#a61b30]",
    thumbHeadline: "Eat for your goals on campus.",
    thumbSub: "Live menus • Macros • AI plates",
    githubUrl: "https://github.com/sherpan26/AI-Dining-Hall-Meal-Planner",
    // demoUrl: "[ADD LIVE VERCEL URL]" — set when deployed; card shows "Demo coming soon" until then
    caseStudy: {
      problem:
        "Students with nutrition goals face rotating menus across four dining halls. Figuring out what to eat to hit daily macros — and tracking what was actually eaten — is slow, manual, and easy to abandon.",
      solution:
        "An AI dining companion: pick a goal, and the app turns today's live Rutgers menus into goal-matched plates with full macros, then closes the loop with portion-adjusted logging, calendar history, and weekly insights.",
      features: [
        "AI meal recommendations built from live dining hall menu data and user nutrition goals",
        "Nutrislice menu integration with FoodPro fallback so recommendations survive a missing data source",
        "Remaining-target recommendations that adapt to what's already been logged that day",
        "Saved plate library and portion-adjusted meal logging",
        "Calendar history, weekly insights, and trusted nutrition resources",
        "Preferences, saved meals, and logs persisted with localStorage — deployable without auth or a database",
      ],
      challenge:
        "Keeping recommendations trustworthy when menu data is incomplete: reconciling Nutrislice and FoodPro sources behind one interface, and recomputing suggestions against each user's remaining daily targets instead of static goals.",
      impact:
        "Turns 'what should I eat at the dining hall?' into a one-tap answer matched to personal goals — with logs and weekly trends that work instantly for any student, no account required.",
      learned:
        "Designing graceful fallbacks across third-party data sources, structuring AI recommendations around live structured menu data, and building a fully client-persisted app that ships without backend state.",
      future: [
        "Hosted live demo on Vercel",
        "Cross-device sync once accounts are added",
        "Hall-aware plate suggestions based on walking distance and hours",
      ],
    },
  },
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
    mockup: "scorecard",
    thumbGradient: "from-forest-950 via-ink to-[#16242c]",
    thumbHeadline: "Score your next upload.",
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
];

/**
 * Compact cards for the "More Projects" grid.
 * Tech lists are intentionally short — tune them to match each repo.
 */
export const miniProjects: MiniProject[] = [
  {
    slug: "tweet-pulse",
    title: "Real-Time Tweet Sentiment Tracker",
    description:
      "Real-time sentiment dashboard that analyzes social posts and visualizes positive, neutral, and negative trends.",
    tech: ["Python", "Kafka", "FastAPI", "MongoDB"],
    tags: ["Data", "NLP"],
    categories: ["Data", "Backend"],
    icon: "activity",
    githubUrl: "https://github.com/sherpan26/tweet-pulse",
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
