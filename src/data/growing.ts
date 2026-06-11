export type GrowingCard = {
  id: string;
  title: string;
  icon: "sprout" | "book" | "trees";
  /** Visual tint of the card */
  tone: "green" | "sand";
  items: string[];
};

export const growingCards: GrowingCard[] = [
  {
    id: "building",
    title: "Currently Building",
    icon: "sprout",
    tone: "green",
    items: [
      "AI-powered creator tools",
      "Full-stack software projects",
      "Data-driven applications",
      "Portfolio improvements",
    ],
  },
  {
    id: "learning",
    title: "Currently Learning",
    icon: "book",
    tone: "sand",
    items: [
      "Enterprise Java and Spring Boot",
      "Backend system design",
      "Distributed systems & event-driven architecture",
      "AI engineering and prompt design",
      "Cloud deployment",
    ],
  },
  {
    id: "outside",
    title: "Outside of Code",
    icon: "trees",
    tone: "green",
    items: [
      "Teaching and mentoring",
      "Residence life leadership",
      "Community building through RUNSA",
      "Running, fitness, and creative growth",
    ],
  },
];
