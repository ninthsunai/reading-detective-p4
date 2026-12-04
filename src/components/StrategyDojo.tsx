import { useState } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { STRATEGY_GUIDES } from '../data/strategies';
import { SKILL_META, type StrategyGuide } from '../types/curriculum';

interface StrategyDojoProps {
  completedDrills: string[];
  onCompleteDrill: (drillId: string) => void;
  onSound: (effect: 'correct' | 'tryAgain' | 'click') => void;
}

export function StrategyDojo({
  completedDrills,
  onCompleteDrill,
  onSound,
}: StrategyDojoProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [wrongAnswers, setWrongAnswers] = useState<Record<string, number[]>>({});

  const handleSelectOption = (
    guide: StrategyGuide,
    drillIdx: number,
    optionIdx: number,
  ) => {
    const drill = guide.drills[drillIdx];
    if (!drill || selectedAnswers[drill.id] === drill.correctIndex) return;

    if (optionIdx === drill.correctIndex) {
      setSelectedAnswers((prev) => ({ ...prev, [drill.id]: optionIdx }));
      onSound('correct');
      onCompleteDrill(drill.id);
    } else {
      onSound('tryAgain');
      setWrongAnswers((prev) => ({
        ...prev,
        [drill.id]: [...(prev[drill.id] || []), optionIdx],
      }));
    }
  };

  return (
    <div>
      <section className="page-header-box">
        <h1>🥋 偵探策略道場｜六大閱讀理解解題法寶</h1>
        <p>
          先看懂每一招的「口訣公式」同「避雷針」，再試做下面 1 分鐘迷你特訓！每完成一題迷你特訓立即賺取 +15 XP。
        </p>
      </section>

      <div className="dojo-grid">
        {STRATEGY_GUIDES.map((guide) => {
          const allDrillsDone = guide.drills.every(
            (d) =>
              completedDrills.includes(d.id) ||
              selectedAnswers[d.id] === d.correctIndex,
          );
          const skillMeta = SKILL_META[guide.skill];

          return (
            <article key={guide.id} className="dojo-card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span
                  className="skill-badge"
                  style={{ backgroundColor: skillMeta.color }}
                >
                  {skillMeta.label}
                </span>
                {allDrillsDone && (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: '#1b7a6e',
                    }}
                  >
                    <CheckCircle2 size={15} /> 已練成
                  </span>
                )}
              </div>

              <div>
                <h2 style={{ margin: '0 0 4px', fontSize: '1.16rem' }}>
                  {guide.icon} {guide.title}
                </h2>
                <p style={{ margin: 0, fontSize: '0.88rem', color: '#5c554c' }}>
                  {guide.subtitle}
                </p>
              </div>

              <div className="dojo-formula">📌 口訣：{guide.formula}</div>

              <ol
                style={{
                  margin: 0,
                  paddingLeft: 20,
                  fontSize: '0.89rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 5,
                }}
              >
                {guide.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>

              <div className="dojo-pitfall">⚠️ {guide.pitfall}</div>

              <div
                style={{
                  background: '#fbf8f1',
                  borderRadius: 10,
                  padding: '10px 12px',
                  fontSize: '0.86rem',
                }}
              >
                <strong>👀 示範例子：</strong>
                {guide.example.snippet}
                <div style={{ color: '#1b7a6e', marginTop: 4, fontWeight: 600 }}>
                  👉 {guide.example.howToSolve}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <strong style={{ fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles size={15} color="#df9423" /> 1 分鐘迷你特訓
                </strong>

                {guide.drills.map((drill, dIdx) => {
                  const isDone =
                    completedDrills.includes(drill.id) ||
                    selectedAnswers[drill.id] === drill.correctIndex;
                  const wrongs = wrongAnswers[drill.id] || [];

                  return (
                    <div key={drill.id} className="dojo-drill-box">
                      <p style={{ margin: '0 0 8px', fontSize: '0.86rem', color: '#5c554c' }}>
                        「{drill.excerpt}」
                      </p>
                      <p style={{ margin: '0 0 10px', fontSize: '0.9rem', fontWeight: 700 }}>
                        {dIdx + 1}. {drill.question}
                      </p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        {drill.options.map((opt, oIdx) => {
                          const isCorrect = isDone && oIdx === drill.correctIndex;
                          const isWrong = wrongs.includes(oIdx);
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              disabled={isDone || isWrong}
                              className={`mc-option-btn ${isWrong ? 'wrong' : ''} ${
                                isCorrect ? 'correct' : ''
                              }`}
                              style={{ padding: '8px 11px', fontSize: '0.86rem' }}
                              onClick={() => handleSelectOption(guide, dIdx, oIdx)}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {isDone && (
                        <p
                          style={{
                            margin: '8px 0 0',
                            fontSize: '0.83rem',
                            color: '#135c53',
                            fontWeight: 600,
                          }}
                        >
                          ✅ {drill.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
