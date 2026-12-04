export type Genre = 'idiom' | 'science' | 'traditional' | 'modern';

export type SkillKey =
  | 'retrieval'
  | 'vocab'
  | 'connector'
  | 'mainIdea'
  | 'inference'
  | 'theme';

export const SKILL_META: Record<
  SkillKey,
  { label: string; shortLabel: string; color: string; homeTip: string }
> = {
  retrieval: {
    label: '找細節定位',
    shortLabel: '找細節',
    color: '#1B7A6E',
    homeTip:
      '陪女兒做題前，先一起用筆圈出題目中的「何時、何地、誰、做了甚麼」關鍵字，再回到文章用手指逐行掃描定位，不要靠記憶猜答案。',
  },
  vocab: {
    label: '猜詞與同義詞',
    shortLabel: '猜詞義',
    color: '#D4821C',
    homeTip:
      '遇見生字先別急著查字典，引導她觀察漢字的「部首（形旁）」猜屬性，並讀前後兩句上文下理，也要習慣題目常把原文詞語換成同義詞提問。',
  },
  connector: {
    label: '捉連接詞因果',
    shortLabel: '連接詞',
    color: '#C96A42',
    homeTip:
      '共讀時玩「連接詞尋寶」：圈出「因為、所以、但是、然而、於是」，讓她說出轉折詞後面作者真正想強調的重點，以及事件的因果關係。',
  },
  mainIdea: {
    label: '歸納段意',
    shortLabel: '歸納段意',
    color: '#2A6F97',
    homeTip:
      '每讀完一段，請她只用一句話說出「這段主要講誰／甚麼事物發生了甚麼事」，並提醒她特別留意每段的「第一句」和「最後一句」。',
  },
  inference: {
    label: '推論與人物分析',
    shortLabel: '推論分析',
    color: '#7A5C38',
    homeTip:
      '練習「結論＋文中證據」句式：問「你覺得主角是怎樣的人？」後，一定要追問「文中哪一個動作或說話證明這一點？」，避免只寫「善良／聰明」兩隻字。',
  },
  theme: {
    label: '領悟主旨',
    shortLabel: '領悟主旨',
    color: '#5C7A47',
    homeTip:
      '讀完整篇後看首段與尾段，特別是故事最後的道理或作者的感嘆，請她用「這個故事想告訴我們……」總結中心思想。',
  },
};

export const GENRE_META: Record<
  Genre,
  { label: string; badge: string; image: string; accent: string; tagline: string }
> = {
  idiom: {
    label: '成語典故',
    badge: '成語探源',
    image: '/images/genre-idiom.png',
    accent: '#C96A42',
    tagline: '從古人故事讀懂四字成語背後的智慧',
  },
  science: {
    label: '科學探索',
    badge: '自然科學',
    image: '/images/genre-science.png',
    accent: '#1B7A6E',
    tagline: '帶上放大鏡，讀懂大自然與生活中的科學奧秘',
  },
  traditional: {
    label: '傳統故事',
    badge: '歷史智慧',
    image: '/images/genre-traditional.png',
    accent: '#B5791B',
    tagline: '走進古典庭園與歷史人物的機智現場',
  },
  modern: {
    label: '現代生活',
    badge: '生活文章',
    image: '/images/genre-modern.png',
    accent: '#336C8C',
    tagline: '貼近香港日常與社區人情的暖心篇章',
  },
};

export interface Sentence {
  id: string;
  text: string;
  isTopicSentence?: boolean;
}

export interface Paragraph {
  index: number;
  sentences: Sentence[];
}

export interface VocabCard {
  word: string;
  radical: string;
  radicalHint: string;
  meaning: string;
  contextTip: string;
}

export type ConnectorType = 'cause' | 'contrast' | 'sequence' | 'addition';

export interface ConnectorHighlight {
  phrase: string;
  type: ConnectorType;
  tip: string;
}

export interface BaseQuestion {
  id: string;
  order: number;
  skill: SkillKey;
  skillLabel: string;
  prompt: string;
  keywordsToHighlight: string[];
  evidenceParagraph: number;
  evidenceSentenceId: string;
  hintLevel1: string;
  strategyTip: string;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'clue-mc' | 'mc';
  options: string[];
  correctIndex: number;
  requireEvidenceTap?: boolean;
}

export interface ShortAnswerQuestion extends BaseQuestion {
  type: 'short-answer';
  formulaLabel: string;
  sentenceTemplate: string;
  builderBlocks: {
    conclusionChoices: string[];
    evidenceChoices: string[];
  };
  rubricPoints: string[];
  requiredKeywords: string[][];
  modelAnswer: string;
}

export type Question = MultipleChoiceQuestion | ShortAnswerQuestion;

export interface Passage {
  id: string;
  weekNumber: number;
  isCustom?: boolean;
  genre: Genre;
  title: string;
  subtitle: string;
  readingMinutes: number;
  difficulty: '入門' | '小四標準' | '進階';
  strategyFocus: {
    id: string;
    name: string;
    badgeIcon: string;
    intro: string;
  };
  predictionQuestion: {
    prompt: string;
    options: string[];
  };
  paragraphs: Paragraph[];
  vocab: VocabCard[];
  connectors: ConnectorHighlight[];
  questions: Question[];
  storyCardReward: {
    title: string;
    summary: string;
    takeaway: string;
  };
}

export interface StrategyMiniDrill {
  id: string;
  excerpt: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StrategyGuide {
  id: string;
  skill: SkillKey;
  order: number;
  title: string;
  subtitle: string;
  icon: string;
  formula: string;
  steps: string[];
  pitfall: string;
  example: {
    snippet: string;
    howToSolve: string;
  };
  drills: StrategyMiniDrill[];
}

export interface CoachFeedback {
  stars: 1 | 2 | 3;
  passed: boolean;
  praise: string;
  tip: string;
  missingPoint: string;
  modelAnswer: string;
  strategyReminder: string;
  provider: 'gemini' | 'workers-ai' | 'rubric';
}

export interface MistakeRecord {
  id: string;
  passageId: string;
  passageTitle: string;
  questionId: string;
  skill: SkillKey;
  skillLabel: string;
  wrongCount: number;
  lastAttemptAt: string;
  redeemed: boolean;
}

export interface PassageCompletion {
  passageId: string;
  bestStars: number;
  maxStars: number;
  completedAt: string;
  attempts: number;
}

export interface StudentProgress {
  detectiveName: string;
  xp: number;
  coins: number;
  streakDays: number;
  lastActiveDate: string;
  completions: Record<string, PassageCompletion>;
  skillStats: Record<SkillKey, { correct: number; total: number }>;
  unlockedBadges: string[];
  unlockedStoryCards: string[];
  completedDrills: string[];
  mistakeVault: MistakeRecord[];
  customPassages: Passage[];
  preferences: {
    voiceMode: 'zh-HK' | 'zh-TW';
    speechRate: 0.75 | 0.9 | 1.0;
    fontSize: 'md' | 'lg' | 'xl';
    fontFamily: 'sans' | 'serif';
    soundMuted: boolean;
    customGeminiKey: string;
  };
}
