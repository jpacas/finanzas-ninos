export type Progress = {
  completedLessons: Record<string, { completedAt: string }>; // ISO
  stars: number;
  coins: number;
  selectedCharacterId?: string;
  unlockedLevels: Record<string, { unlockedAt: string; costCoins: number }>; // by levelId
  quizScores: Record<string, { correct: number; total: number; lastAt: string }>;
};

const KEY = 'finanzasNinos.progress.v1';

// NOTE: coins are also used by the Phaser 2D world as a shared currency.

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { completedLessons: {}, stars: 0, coins: 0, unlockedLevels: {}, quizScores: {} };
    const parsed = JSON.parse(raw) as Progress;
    return {
      completedLessons: parsed.completedLessons || {},
      stars: Number(parsed.stars || 0),
      coins: Number((parsed as any).coins || 0),
      selectedCharacterId: (parsed as any).selectedCharacterId || undefined,
      unlockedLevels: (parsed as any).unlockedLevels || {},
      quizScores: parsed.quizScores || {},
    };
  } catch {
    return { completedLessons: {}, stars: 0, coins: 0, unlockedLevels: {}, quizScores: {} };
  }
}

export function saveProgress(p: Progress) {
  localStorage.setItem(KEY, JSON.stringify(p));
}

export function awardStars(p: Progress, add: number) {
  p.stars = Math.max(0, (p.stars || 0) + add);
}

export function awardCoins(p: Progress, add: number) {
  p.coins = Math.max(0, (p.coins || 0) + add);
}

export function spendCoins(p: Progress, coins: number) {
  p.coins = Math.max(0, (p.coins || 0) - Math.max(0, coins));
}

export function unlockLevel(p: Progress, levelId: string, costCoins: number) {
  p.unlockedLevels = p.unlockedLevels || {};
  p.unlockedLevels[levelId] = { unlockedAt: new Date().toISOString(), costCoins };
}

export function markLessonCompleted(p: Progress, lessonId: string) {
  p.completedLessons[lessonId] = { completedAt: new Date().toISOString() };
}

export function setQuizScore(p: Progress, quizId: string, correct: number, total: number) {
  p.quizScores[quizId] = { correct, total, lastAt: new Date().toISOString() };
}
