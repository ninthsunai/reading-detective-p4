import type { Passage, SkillKey, StudentProgress } from '../types/curriculum';
import { BUILTIN_PASSAGES } from '../data/passages';

const STORAGE_KEY = 'reading_detective_p4_progress_v1';

function todayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createInitialProgress(): StudentProgress {
  return {
    detectiveName: '小偵探晴晴',
    xp: 0,
    coins: 20,
    streakDays: 1,
    lastActiveDate: todayKey(),
    completions: {},
    skillStats: {
      retrieval: { correct: 0, total: 0 },
      vocab: { correct: 0, total: 0 },
      connector: { correct: 0, total: 0 },
      mainIdea: { correct: 0, total: 0 },
      inference: { correct: 0, total: 0 },
      theme: { correct: 0, total: 0 },
    },
    unlockedBadges: [],
    unlockedStoryCards: [],
    completedDrills: [],
    mistakeVault: [],
    customPassages: [],
    preferences: {
      voiceMode: 'zh-HK',
      speechRate: 0.9,
      fontSize: 'lg',
      fontFamily: 'sans',
      soundMuted: false,
      customGeminiKey: '',
    },
  };
}

export function loadProgress(): StudentProgress {
  const base = createInitialProgress();
  if (typeof window === 'undefined') return base;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      ...base,
      ...parsed,
      skillStats: {
        ...base.skillStats,
        ...(parsed.skillStats || {}),
      },
      preferences: {
        ...base.preferences,
        ...(parsed.preferences || {}),
      },
      completions: parsed.completions || {},
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
      unlockedStoryCards: Array.isArray(parsed.unlockedStoryCards) ? parsed.unlockedStoryCards : [],
      completedDrills: Array.isArray(parsed.completedDrills) ? parsed.completedDrills : [],
      mistakeVault: Array.isArray(parsed.mistakeVault) ? parsed.mistakeVault : [],
      customPassages: Array.isArray(parsed.customPassages) ? parsed.customPassages : [],
    };
  } catch {
    return base;
  }
}

export function saveProgress(progress: StudentProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage quota exceeded — ignore safely
  }
}

export function touchDailyStreak(progress: StudentProgress): StudentProgress {
  const today = todayKey();
  if (progress.lastActiveDate === today) return progress;

  const prev = new Date(`${progress.lastActiveDate}T00:00:00`);
  const curr = new Date(`${today}T00:00:00`);
  const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));

  const nextStreak = diffDays === 1 ? progress.streakDays + 1 : 1;
  const nextBadges = new Set(progress.unlockedBadges);
  if (nextStreak >= 3) nextBadges.add('streak-3');

  return {
    ...progress,
    streakDays: nextStreak,
    lastActiveDate: today,
    unlockedBadges: Array.from(nextBadges),
  };
}

export function evaluateNewlyEarnedBadges(
  progress: StudentProgress,
  allPassages: Passage[],
): string[] {
  const badges = new Set(progress.unlockedBadges);
  const completedIds = Object.keys(progress.completions);

  if (completedIds.length >= 1) badges.add('first-case');
  if (progress.completedDrills.length >= 3) badges.add('dojo-graduate');
  if (progress.streakDays >= 3) badges.add('streak-3');
  if (progress.customPassages.length >= 1) badges.add('custom-creator');

  const hasPerfect = Object.values(progress.completions).some(
    (c) => c.bestStars >= c.maxStars && c.maxStars > 0,
  );
  if (hasPerfect) badges.add('perfect-three-stars');

  const hasRedeemed = progress.mistakeVault.some((m) => m.redeemed);
  if (hasRedeemed) badges.add('mistake-redeemer');

  const completedBuiltinByGenre = (genre: Passage['genre']) =>
    BUILTIN_PASSAGES.filter((p) => p.genre === genre).every((p) => Boolean(progress.completions[p.id]));

  if (completedBuiltinByGenre('idiom')) badges.add('idiom-scholar');
  if (completedBuiltinByGenre('science')) badges.add('science-explorer');
  if (completedBuiltinByGenre('traditional')) badges.add('heritage-keeper');
  if (completedBuiltinByGenre('modern')) badges.add('city-observer');

  if (BUILTIN_PASSAGES.every((p) => Boolean(progress.completions[p.id]))) {
    badges.add('grand-collector');
  }

  void allPassages;
  return Array.from(badges);
}

export function getSkillAccuracyList(
  skillStats: Record<SkillKey, { correct: number; total: number }>,
): Array<{ skill: SkillKey; accuracy: number; total: number }> {
  return (Object.keys(skillStats) as SkillKey[]).map((skill) => {
    const stat = skillStats[skill];
    const accuracy = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
    return { skill, accuracy, total: stat.total };
  });
}

export function exportProgressJson(progress: StudentProgress): string {
  const sanitized: StudentProgress = {
    ...progress,
    preferences: {
      ...progress.preferences,
      customGeminiKey: '',
    },
  };
  return JSON.stringify(sanitized, null, 2);
}
