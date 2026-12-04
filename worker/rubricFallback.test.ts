import { describe, expect, it } from 'vitest';
import { evaluateWithRubricFallback } from './rubricFallback';

describe('evaluateWithRubricFallback', () => {
  const sampleInput = {
    requiredKeywords: [
      ['冷靜', '沉著', '機智', '變通'],
      ['石', '砸', '缸', '水'],
    ],
    rubricPoints: [
      '點出司馬光冷靜機智的性格特點',
      '舉出他搬起大石頭砸破水缸讓水流走救人的證據',
    ],
    modelAnswer:
      '我認為司馬光是一個沉著冷靜又機智的孩子，因為他抱起大石頭砸破水缸讓水流走救出同伴。',
    formulaLabel: '性格特點 ＋ 因為文中提到……',
  };

  it('awards 1 star when answer is too short', () => {
    const res = evaluateWithRubricFallback({
      ...sampleInput,
      studentAnswer: '聰明',
    });
    expect(res.stars).toBe(1);
    expect(res.passed).toBe(false);
    expect(res.provider).toBe('rubric');
  });

  it('awards 2 stars when only one rubric dimension is present', () => {
    const res = evaluateWithric(
      '我認為司馬光是一個十分冷靜而且有勇氣的小朋友。',
    );
    expect(res.stars).toBe(2);
    expect(res.passed).toBe(true);

    function evaluateWithric(studentAnswer: string) {
      return evaluateWithRubricFallback({
        ...sampleInput,
        studentAnswer,
      });
    }
  });

  it('awards 3 stars when both conclusion and evidence keywords are covered cleanly', () => {
    const res = evaluateWithRubricFallback({
      ...sampleInput,
      studentAnswer:
        '我認為司馬光是一個沉著冷靜又機智的孩子，因為當大家慌張哭跑時，他抱起大石頭砸破水缸救出同伴。',
    });
    expect(res.stars).toBe(3);
    expect(res.passed).toBe(true);
    expect(res.provider).toBe('rubric');
  });
});
