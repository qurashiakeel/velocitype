// src/lib/types.ts

export interface KeystrokeLog {
  char: string;
  isCorrect: boolean;
  timestamp: number;
}

export interface SessionStats {
  wpm: number;
  accuracy: number;
  totalTime: number;
  errors: number;
  difficultKeys: string[];
}

export interface Lesson {
  id: number;
  title: string;
  description: string;
  content: string;
  minWpm: number;
  minAccuracy: number;
}

// NEW: Game Stats Interface
export interface GameStats {
  fallingWordsHighScore: number;
  timeAttackHighScore: number;
  suddenDeathHighScore: number; // New Game 3
  ninjaKeysHighScore: number; // New Game 4
}

export interface UserProgress {
  userName?: string; // NEW: Added this
  completedLessons: {
    lessonId: number;
    bestWpm: number;
    bestAccuracy: number;
    completedAt: string;
  }[];
  globalStats: {
    totalTimeTyped: number;
    averageWpm: number;
    highestWpm: number;
    keysPracticed: Record<string, number>;
  };
  games: GameStats;
  settings: {
    theme: 'light' | 'dark' | 'system';
    soundEnabled: boolean;
    showVirtualKeyboard: boolean;
  };
}
