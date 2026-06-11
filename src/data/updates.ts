export type UpdateType = "video" | "blog" | "project";

export type Update = {
  id: string;
  title: string;
  date: string;
  description: string;
  type: UpdateType;
  /** Tailwind gradient classes for the thumbnail */
  thumbGradient: string;
  /** Large display word(s) over the thumbnail */
  thumbLabel: string;
  /** Video length, shown as a badge when type === "video" */
  duration?: string;
  /** Optional external link (YouTube, blog post, etc.) */
  href?: string;
};

/**
 * Placeholder feed — swap titles, dates, and links as you publish.
 * Add an `href` to make a whole card clickable.
 */
export const updates: Update[] = [
  {
    id: "what-im-building",
    title: "What I'm Building",
    date: "Coming soon",
    description:
      "A quick update on the projects I'm currently working on and what's next.",
    type: "video",
    thumbGradient: "from-forest-900 via-forest-700 to-moss-500",
    thumbLabel: "WHAT I'M BUILDING",
  },
  {
    id: "internship-lessons",
    title: "Lessons from My Internship",
    date: "Coming soon",
    description:
      "Key takeaways from building anomaly-detection pipelines at AgriAI — and what's ahead at Fiserv.",
    type: "blog",
    thumbGradient: "from-ink via-forest-900 to-forest-600",
    thumbLabel: "INTERNSHIP LESSONS",
  },
  {
    id: "creators-hub-breakdown",
    title: "Project Breakdown: Creator's Hub",
    date: "Coming soon",
    description:
      "Deep dive into the architecture, scoring engine, and tech stack behind Creator's Hub.",
    type: "project",
    thumbGradient: "from-forest-950 via-forest-800 to-forest-500",
    thumbLabel: "PROJECT BREAKDOWN",
  },
  {
    id: "teaching-data-structures",
    title: "Teaching Data Structures at Rutgers",
    date: "Coming soon",
    description:
      "What mentoring 200+ students taught me about algorithms, communication, and learning in public.",
    type: "blog",
    thumbGradient: "from-forest-800 via-forest-600 to-moss-500",
    thumbLabel: "TEACHING CS",
  },
];
