export type LeadershipRole = {
  id: string;
  role: string;
  organization: string;
  dates: string;
  icon: "shield" | "flag";
  bullets: string[];
};

export const leadershipRoles: LeadershipRole[] = [
  {
    id: "resident-assistant",
    role: "Resident Assistant",
    organization: "Rutgers University",
    dates: "Aug 2024 – May 2026",
    icon: "shield",
    bullets: [
      "Facilitated 40+ resident conflicts, documented 20+ cases, and coordinated follow-up using university protocols.",
    ],
  },
  {
    id: "runsa-president",
    role: "President",
    organization: "Rutgers University Nepalese Student Association",
    dates: "Sep 2025 – Present",
    icon: "flag",
    bullets: [
      "Spearheaded the revival of a dormant organization, boosting membership by 40% and growing its budget by 20%.",
    ],
  },
];
