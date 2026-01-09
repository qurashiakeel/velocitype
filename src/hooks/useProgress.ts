import { useLocalStorage } from './useLocalStorage';
import type { UserProgress } from '@/lib/types';

const INITIAL_PROGRESS: UserProgress = {
  userName: 'Guest User', // Default name
  completedLessons: [],
  globalStats: {
    totalTimeTyped: 0,
    averageWpm: 0,
    highestWpm: 0,
    keysPracticed: {},
  },
  games: {
    fallingWordsHighScore: 0,
    timeAttackHighScore: 0,
    suddenDeathHighScore: 0,
    ninjaKeysHighScore: 0,
  },
  settings: {
    theme: 'system',
    soundEnabled: true,
    showVirtualKeyboard: true,
  },
};

export const useProgress = () => {
  const [progress, setProgress] = useLocalStorage<UserProgress>(
    'typemaster_progress_v2',
    INITIAL_PROGRESS
  );

  // ... (keep saveLessonResult and saveGameScore exactly the same) ...
  const saveLessonResult = (
    lessonId: number,
    wpm: number,
    accuracy: number,
    badKeys: Record<string, number> = {}
  ) => {
    // ... (copy existing logic from previous step)
    // For brevity, I'm assuming you keep the existing logic here.
    // If you lost it, copy it from the Games step.
    setProgress((prev) => {
      const existingRecordIndex = prev.completedLessons.findIndex(
        (l) => l.lessonId === lessonId
      );
      let newCompletedLessons = [...prev.completedLessons];
      if (existingRecordIndex >= 0) {
        const existing = newCompletedLessons[existingRecordIndex];
        if (wpm > existing.bestWpm) {
          newCompletedLessons[existingRecordIndex] = {
            ...existing,
            bestWpm: wpm,
            bestAccuracy: Math.max(existing.bestAccuracy, accuracy),
            completedAt: new Date().toISOString(),
          };
        }
      } else {
        newCompletedLessons.push({
          lessonId,
          bestWpm: wpm,
          bestAccuracy: accuracy,
          completedAt: new Date().toISOString(),
        });
      }

      const updatedKeysPracticed = { ...prev.globalStats.keysPracticed };
      Object.entries(badKeys).forEach(([key, count]) => {
        updatedKeysPracticed[key] = (updatedKeysPracticed[key] || 0) + count;
      });

      const totalLessons = newCompletedLessons.length;
      const totalWpmSum = newCompletedLessons.reduce(
        (acc, curr) => acc + curr.bestWpm,
        0
      );
      const newAverage = Math.round(totalWpmSum / (totalLessons || 1));

      return {
        ...prev,
        completedLessons: newCompletedLessons,
        globalStats: {
          ...prev.globalStats,
          highestWpm: Math.max(prev.globalStats.highestWpm, wpm),
          averageWpm: newAverage,
          keysPracticed: updatedKeysPracticed,
        },
      };
    });
  };

  const saveGameScore = (game: keyof UserProgress['games'], score: number) => {
    setProgress((prev) => {
      const currentHigh = prev.games?.[game] || 0;
      if (score > currentHigh) {
        return { ...prev, games: { ...prev.games, [game]: score } };
      }
      return prev;
    });
  };

  // NEW: Update User Name
  const updateName = (name: string) => {
    setProgress((prev) => ({ ...prev, userName: name }));
  };

  // NEW: Update Settings
  const updateSettings = (newSettings: Partial<UserProgress['settings']>) => {
    setProgress((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...newSettings },
    }));
  };

  // NEW: Reset All Data
  const resetProgress = () => {
    setProgress(INITIAL_PROGRESS);
    window.location.reload(); // Hard refresh to clear state
  };

  return {
    progress,
    saveLessonResult,
    saveGameScore,
    updateName,
    updateSettings,
    resetProgress,
  };
};
