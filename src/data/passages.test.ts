import { describe, expect, it } from 'vitest';
import { BUILTIN_PASSAGES } from './passages';
import { STRATEGY_GUIDES } from './strategies';

const SIMPLIFIED_ONLY_CHARS =
  /[为什么这说话语读听写问题对错个们来时间发现经过结虽让帮给从东风云学习书词义识变关较设举数类议论线价观体验历节动长旧后内开气声态]/;

describe('HK P4 Built-in Passages Integrity', () => {
  it('contains 8 weekly passages across all 4 required genres', () => {
    expect(BUILTIN_PASSAGES).toHaveLength(8);
    const ids = new Set(BUILTIN_PASSAGES.map((p) => p.id));
    expect(ids.size).toBe(8);

    const genres = new Set(BUILTIN_PASSAGES.map((p) => p.genre));
    expect(genres).toEqual(new Set(['idiom', 'science', 'traditional', 'modern']));
  });

  it('has valid paragraph/sentence structure, verbatim vocab & connectors, and valid question links', () => {
    for (const passage of BUILTIN_PASSAGES) {
      expect(passage.paragraphs.length).toBeGreaterThanOrEqual(4);
      expect(passage.questions).toHaveLength(5);

      const sentenceMap = new Map<string, number>();
      let fullText = '';

      passage.paragraphs.forEach((para, idx) => {
        expect(para.index).toBe(idx + 1);
        expect(para.sentences.length).toBeGreaterThanOrEqual(1);
        for (const s of para.sentences) {
          expect(sentenceMap.has(s.id)).toBe(false);
          sentenceMap.set(s.id, para.index);
          fullText += s.text;
        }
      });

      expect(fullText.length).toBeGreaterThanOrEqual(260);

      // Vocab must appear verbatim inside the passage
      expect(passage.vocab.length).toBeGreaterThanOrEqual(3);
      for (const v of passage.vocab) {
        expect(fullText.includes(v.word)).toBe(true);
      }

      // Connectors must appear verbatim inside the passage
      expect(passage.connectors.length).toBeGreaterThanOrEqual(2);
      for (const c of passage.connectors) {
        expect(fullText.includes(c.phrase)).toBe(true);
      }

      // Validate all 5 questions
      for (const q of passage.questions) {
        const mappedPara = sentenceMap.get(q.evidenceSentenceId);
        expect(mappedPara).toBe(q.evidenceParagraph);
        expect(q.hintLevel1.length).toBeGreaterThan(5);
        expect(q.strategyTip.length).toBeGreaterThan(5);

        if (q.type === 'short-answer') {
          expect(q.builderBlocks.conclusionChoices.length).toBeGreaterThanOrEqual(3);
          expect(q.builderBlocks.evidenceChoices.length).toBeGreaterThanOrEqual(3);
          expect(q.requiredKeywords.length).toBeGreaterThanOrEqual(2);
          expect(q.modelAnswer.length).toBeGreaterThan(15);
        } else {
          expect(q.options.length).toBe(4);
          expect(q.correctIndex).toBeGreaterThanOrEqual(0);
          expect(q.correctIndex).toBeLessThan(q.options.length);
        }
      }
    }
  });

  it('uses Traditional Chinese without leaked Simplified-only characters', () => {
    const serialized = JSON.stringify(BUILTIN_PASSAGES) + JSON.stringify(STRATEGY_GUIDES);
    const match = serialized.match(SIMPLIFIED_ONLY_CHARS);
    expect(match).toBeNull();
  });

  it('includes 6 strategy guides with 2 valid mini-drills each', () => {
    expect(STRATEGY_GUIDES).toHaveLength(6);
    for (const g of STRATEGY_GUIDES) {
      expect(g.drills).toHaveLength(2);
      for (const d of g.drills) {
        expect(d.options).toHaveLength(4);
        expect(d.correctIndex).toBeGreaterThanOrEqual(0);
        expect(d.correctIndex).toBeLessThan(4);
      }
    }
  });
});
