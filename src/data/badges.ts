export interface DetectiveRank {
  level: number;
  title: string;
  minXp: number;
  icon: string;
  description: string;
}

export const DETECTIVE_RANKS: DetectiveRank[] = [
  {
    level: 1,
    title: '見習小偵探',
    minXp: 0,
    icon: '🎒',
    description: '剛領到偵探筆記本，準備好帶著好奇心去尋寶！',
  },
  {
    level: 2,
    title: '放大鏡新星',
    minXp: 120,
    icon: '🔍',
    description: '開始懂得圈出題目關鍵字，不再憑感覺亂猜了！',
  },
  {
    level: 3,
    title: '線索獵手',
    minXp: 280,
    icon: '🧭',
    description: '能迅速在段落裡定位線索句，還會看連接詞信號！',
  },
  {
    level: 4,
    title: '閱讀神探',
    minXp: 480,
    icon: '🦉',
    description: '學會用積木公式寫出有理有據的推論短答！',
  },
  {
    level: 5,
    title: '黃金大偵探',
    minXp: 720,
    icon: '🏅',
    description: '無論科學、成語、傳統定現代文章都難不倒你！',
  },
  {
    level: 6,
    title: '傳奇福爾摩斯',
    minXp: 1000,
    icon: '👑',
    description: '小四閱讀理解滿級達人，能看透文字背後的深意！',
  },
];

export function getRankInfo(xp: number): {
  current: DetectiveRank;
  next: DetectiveRank | null;
  progressPercent: number;
} {
  let current = DETECTIVE_RANKS[0];
  for (const rank of DETECTIVE_RANKS) {
    if (xp >= rank.minXp) current = rank;
  }
  const idx = DETECTIVE_RANKS.findIndex((r) => r.level === current.level);
  const next = idx < DETECTIVE_RANKS.length - 1 ? DETECTIVE_RANKS[idx + 1] : null;
  if (!next) {
    return { current, next: null, progressPercent: 100 };
  }
  const span = next.minXp - current.minXp;
  const gained = xp - current.minXp;
  const progressPercent = Math.min(100, Math.max(0, Math.round((gained / span) * 100)));
  return { current, next, progressPercent };
}

export interface BadgeDef {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const BADGES: BadgeDef[] = [
  {
    id: 'first-case',
    name: '初試啼聲',
    icon: '🌟',
    description: '完成人生第一篇偵探閱讀任務！',
  },
  {
    id: 'sharp-eyes',
    name: '火眼金睛',
    icon: '🔎',
    description: '在文章裡一擊即中點出「線索句」！',
  },
  {
    id: 'perfect-three-stars',
    name: '三星神探',
    icon: '🏆',
    description: '在一篇任務中奪得滿分（15/15 顆星或全對）！',
  },
  {
    id: 'idiom-scholar',
    name: '成語小博士',
    icon: '🖌️',
    description: '完成所有預載成語典故閱讀任務。',
  },
  {
    id: 'science-explorer',
    name: '小小科學家',
    icon: '🔬',
    description: '完成所有預載科學探索閱讀任務。',
  },
  {
    id: 'heritage-keeper',
    name: '歷史小旅人',
    icon: '🏮',
    description: '完成所有預載傳統故事閱讀任務。',
  },
  {
    id: 'city-observer',
    name: '社區觀察家',
    icon: '🏙️',
    description: '完成所有預載現代生活閱讀任務。',
  },
  {
    id: 'dojo-graduate',
    name: '秘笈全通關',
    icon: '🥋',
    description: '在策略道場完成至少 3 個閱讀法寶訓練！',
  },
  {
    id: 'mistake-redeemer',
    name: '改錯小英雄',
    icon: '💎',
    description: '在錯題寶藏盒成功重做並攻克一道曾答錯的題目。',
  },
  {
    id: 'streak-3',
    name: '三日閱讀火苗',
    icon: '🔥',
    description: '保持連續 3 天登入練習或完成週任務。',
  },
  {
    id: 'custom-creator',
    name: '魔法新篇章',
    icon: '✨',
    description: '在 AI 出題室成功創造專屬的每週閱讀文章！',
  },
  {
    id: 'grand-collector',
    name: '全卷大滿貫',
    icon: '📚',
    description: '完成第 1 至第 8 週全部基礎任務！',
  },
];
