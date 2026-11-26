export interface CaseCatalogItem {
  id: string;
  caseNumber: string;
  title: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard";
  time: string;
  icon: string;
  path: string | null;
  isAvailable: boolean;
}

export const caseCatalog: CaseCatalogItem[] = [
  {
    id: "missing-necklace",
    caseNumber: "CASE 001",
    title: "The Missing Necklace",
    description:
      "A diamond necklace disappears during a birthday party. Four people, four different stories. Can you identify the thief?",
    difficulty: "Easy",
    time: "10–15 min",
    icon: "necklace",
    path: "/investigation/missing-necklace",
    isAvailable: true,
  },
  {
    id: "locked-room",
    caseNumber: "CASE 002",
    title: "The Locked Room Mystery",
    description:
      "Adrian Blackwood is found unconscious in a locked study, and a valuable diamond has disappeared. Six suspects, one locked room, and a hidden truth.",
    difficulty: "Medium",
    time: "20–25 min",
    icon: "locked",
    path: "/investigation/locked-room",
    isAvailable: true,
  },
  {
    id: "locked-office",
    caseNumber: "CASE 003",
    title: "The Locked Office",
    description:
      "A valuable document vanishes from a locked office. Nobody admits entering the room. What really happened?",
    difficulty: "Medium",
    time: "20–25 min",
    icon: "locked",
    path: "/investigation/locked-office",
    isAvailable: true,
  },
];
