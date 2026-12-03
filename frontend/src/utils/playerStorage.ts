import type { CaseHistory, PlayerProfile, CaseProgress } from "../types/player";
import { getNewAchievements } from "./achievementUtils";
const PLAYER_STORAGE_KEY = "detective-room-player";

const defaultPlayer: PlayerProfile = {
  detectiveName: "Detective",
  totalPoints: 0,
  completedCases: 0,
  bestRating: "C",
  caseHistory: [],
  achievements: [],
  caseProgress: [],
};

export const getPlayerProfile = (): PlayerProfile => {
  const storedProfile = localStorage.getItem(PLAYER_STORAGE_KEY);

  if (!storedProfile) {
    return defaultPlayer;
  }

  try {
    const parsedProfile = JSON.parse(storedProfile) as Partial<PlayerProfile>;

    return {
      ...defaultPlayer,
      ...parsedProfile,
      achievements: parsedProfile.achievements ?? [],
      caseProgress: parsedProfile.caseProgress ?? [],
    };
  } catch {
    return defaultPlayer;
  }
};

export const savePlayerProfile = (profile: PlayerProfile): void => {
  localStorage.setItem(PLAYER_STORAGE_KEY, JSON.stringify(profile));
};

export const saveCaseProgress = (
  caseId: string,
  discoveredClueIds: number[],
): void => {
  const profile = getPlayerProfile();

  // Don't keep progress for a case that is already completed.
  if (profile.caseHistory.some((item) => item.caseId === caseId)) {
    return;
  }

  const updatedProgress: CaseProgress = {
    caseId,
    discoveredClueIds,
    updatedAt: new Date().toISOString(),
  };

  const caseProgress = profile.caseProgress.filter(
    (item) => item.caseId !== caseId,
  );

  savePlayerProfile({
    ...profile,
    caseProgress: [...caseProgress, updatedProgress],
  });
};

export const saveCaseResult = (caseResult: CaseHistory): void => {
  const profile = getPlayerProfile();

  // Keep only one history entry per case.
  const historyMap = new Map<string, CaseHistory>();

  profile.caseHistory.forEach((item) => {
    const existing = historyMap.get(item.caseId);

    if (
      !existing ||
      new Date(item.completedAt).getTime() >
        new Date(existing.completedAt).getTime()
    ) {
      historyMap.set(item.caseId, item);
    }
  });

  // Update the existing case result or add a new one.
  historyMap.set(caseResult.caseId, caseResult);

  const updatedCaseHistory = Array.from(historyMap.values());

  // Calculate points using one result per case.
  const totalPoints = updatedCaseHistory.reduce(
    (total, item) => total + item.score,
    0,
  );

  const completedCases = updatedCaseHistory.length;

  const ratingOrder = ["C", "B", "A", "S"];

  const currentRatingIndex = ratingOrder.indexOf(profile.bestRating);
  const newRatingIndex = ratingOrder.indexOf(caseResult.rating);

  const bestRating =
    newRatingIndex > currentRatingIndex
      ? caseResult.rating
      : profile.bestRating;

  const updatedProfile: PlayerProfile = {
    ...profile,
    totalPoints,
    completedCases,
    bestRating,
    caseHistory: updatedCaseHistory,
    caseProgress: profile.caseProgress.filter(
      (item) => item.caseId !== caseResult.caseId,
    ),
  };

  // Check for newly unlocked achievements.
  const newAchievements = getNewAchievements(
    completedCases,
    caseResult.discoveredClues,
    caseResult.totalClues,
    caseResult.isCorrectAccusation,
    profile.achievements?.map((item) => item.achievementId),
  );

  updatedProfile.achievements = [
    ...(profile.achievements ?? []),
    ...newAchievements.map((achievement) => ({
      achievementId: achievement.id,
      unlockedAt: new Date().toISOString(),
    })),
  ];

  savePlayerProfile(updatedProfile);
};
