import type { CoachFeedback } from '../src/types/curriculum';

export interface RubricEvalInput {
  studentAnswer: string;
  requiredKeywords?: string[][];
  rubricPoints: string[];
  modelAnswer: string;
  formulaLabel?: string;
}

export function evaluateWithRubricFallback(input: RubricEvalInput): CoachFeedback {
  const answer = input.studentAnswer.trim();
  const groups = input.requiredKeywords ?? [];

  if (answer.length < 4) {
    return {
      stars: 1,
      passed: false,
      praise: '你已經跨出第一步嘗試下筆啦，很棒！',
      tip: '回答小四短答時，不要只寫兩個字，試著套用答題公式寫成完整一句話（先寫結論，再寫「因為文中提到……」）。',
      missingPoint: input.rubricPoints[0] || '缺少核心原因與文章中的具體線索。',
      modelAnswer: input.modelAnswer,
      strategyReminder: input.formulaLabel || '記得用「結論 ＋ 因為文中提到……」作答！',
      provider: 'rubric',
    };
  }

  let matchedGroups = 0;
  const missingGroupIndices: number[] = [];

  groups.forEach((group, idx) => {
    const hit = group.some((kw) => answer.includes(kw));
    if (hit) {
      matchedGroups += 1;
    } else {
      missingGroupIndices.push(idx);
    }
  });

  const hasReasoningConnector =
    answer.includes('因為') ||
    answer.includes('所以') ||
    answer.includes('結果') ||
    answer.includes('而且') ||
    answer.includes('體會');

  const totalGroups = groups.length;

  if (totalGroups > 0 && matchedGroups === totalGroups && answer.length >= 16) {
    return {
      stars: 3,
      passed: true,
      praise: hasReasoningConnector
        ? '太棒了！你不但用連接詞把因果關係串起來，更把文章裡的關鍵證據講得清清楚楚！'
        : '太棒了！你的答案把題目要求的重點和文章線索都找齊了，完全抓住核心！',
      tip: '這份答案已經達到三星偵探水準，繼續保持「先給結論、再舉文中證據」的好習慣！',
      missingPoint: '所有關鍵要點都齊全啦！',
      modelAnswer: input.modelAnswer,
      strategyReminder: input.formulaLabel || '結論 ＋ 文中證據 ＝ 滿分短答！',
      provider: 'rubric',
    };
  }

  if (matchedGroups >= 1 || (totalGroups === 0 && answer.length >= 16)) {
    const firstMissingIdx = missingGroupIndices[0] ?? 1;
    const missingDesc =
      input.rubricPoints[firstMissingIdx] ||
      input.rubricPoints[input.rubricPoints.length - 1] ||
      '再補上另一半文章中的具體證據或因果說明';

    return {
      stars: 2,
      passed: true,
      praise: '方向非常正確！你已經敏銳地抓住了其中一個重要線索，值得鼓勵！',
      tip: '只差臨門一腳就可以拿滿三星了！檢查一下有沒有同時寫齊「結論／原因」和「文章中的具體做法或結果」。',
      missingPoint: `還可以補充：${missingDesc}`,
      modelAnswer: input.modelAnswer,
      strategyReminder: input.formulaLabel || '檢查答案是否兼顧「結論」與「文中證據」兩部分！',
      provider: 'rubric',
    };
  }

  return {
    stars: 1,
    passed: false,
    praise: '欣賞你願意自己思考並寫出句子，這比空著不答好得多！',
    tip: '這題的線索就在文章的重點段落裡，建議先按下左邊的「錦囊提示」定位句子，再試著用「積木拼句模式」組織看看！',
    missingPoint: input.rubricPoints.join('；') || '未能對應題目所需的文章關鍵線索。',
    modelAnswer: input.modelAnswer,
    strategyReminder: input.formulaLabel || '先回原文鎖定線索句，再組織自己的句子！',
    provider: 'rubric',
  };
}
