export interface CaseHistory {
  caseId: string;
  caseTitle: string;
  score: number;
  rating: string;
  isCorrectAccusation: boolean;
  discoveredClues: number;
  totalClues: number;
  completedAt: string;
}

export interface CaseProgress {
  caseId: string;
  discoveredClueIds: number[];
  updatedAt: string;
}

export interface PlayerProfile {
  detectiveName: string;
  totalPoints: number;
  completedCases: number;
  bestRating: string;
  caseHistory: CaseHistory[];
  caseProgress: CaseProgress[];
  achievements: {
    achievementId: string;
    unlockedAt: string;
  }[];
}
