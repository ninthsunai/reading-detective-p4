import { RotateCcw, Sparkles, CheckCircle2 } from 'lucide-react';
import type { MistakeRecord, Passage } from '../types/curriculum';
import { SKILL_META } from '../types/curriculum';

interface MistakeVaultProps {
  mistakes: MistakeRecord[];
  passages: Passage[];
  onRetryMistake: (passage: Passage, questionIndex: number) => void;
}

export function MistakeVault({
  mistakes,
  passages,
  onRetryMistake,
}: MistakeVaultProps) {
  const pending = mistakes.filter((m) => !m.redeemed);
  const redeemed = mistakes.filter((m) => m.redeemed);

  const openQuestion = (m: MistakeRecord) => {
    const passage = passages.find((p) => p.id === m.passageId);
    if (!passage) return;
    const qIdx = passage.questions.findIndex((q) => q.id === m.questionId);
    onRetryMistake(passage, qIdx >= 0 ? qIdx : 0);
  };

  return (
    <div>
      <section className="page-header-box">
        <h1>💎 錯題寶藏盒｜把答錯變成進步能量！</h1>
        <p>
          真正的高手不是從來不錯，而是懂得看清失分原因、再戰一回合！重新挑戰並一次答對，即可奪回「改錯進步星」同 +20 XP！
        </p>
      </section>

      {mistakes.length === 0 ? (
        <div className="surface-card" style={{ padding: '36px 24px', textAlign: 'center' }}>
          <div style={{ fontSize: '2.4rem', marginBottom: 8 }}>🔎✨</div>
          <h2 style={{ margin: '0 0 8px' }}>寶藏盒暫時空空如也！</h2>
          <p style={{ margin: 0, color: '#5c554c' }}>
            當你在每週任務裡遇到卡關或答錯的題目，系統會自動幫你收藏在這裡方便重溫。
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <section>
            <h2 style={{ margin: '0 0 12px', fontSize: '1.15rem' }}>
              🎯 待改錯挑戰 ({pending.length})
            </h2>

            {pending.length === 0 ? (
              <div className="surface-card" style={{ padding: 18 }}>
                太厲害啦！所有錯題都被你成功攻克了！
              </div>
            ) : (
              <div className="vault-list">
                {pending.map((m) => {
                  const passage = passages.find((p) => p.id === m.passageId);
                  const q = passage?.questions.find((item) => item.id === m.questionId);
                  const meta = SKILL_META[m.skill];
                  return (
                    <article key={m.id} className="vault-item">
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: 10,
                          marginBottom: 8,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span
                            className="skill-badge"
                            style={{ backgroundColor: meta.color }}
                          >
                            {meta.label}
                          </span>
                          <strong>《{m.passageTitle}》</strong>
                        </div>
                        <span style={{ fontSize: '0.82rem', color: '#847a6e' }}>
                          曾卡關 {m.wrongCount} 次
                        </span>
                      </div>

                      {q && (
                        <p style={{ margin: '0 0 10px', fontSize: '0.96rem', fontWeight: 600 }}>
                          {q.prompt}
                        </p>
                      )}

                      {q && (
                        <p style={{ margin: '0 0 12px', fontSize: '0.86rem', color: '#5c554c' }}>
                          💡 解題提示：{q.hintLevel1}
                        </p>
                      )}

                      <button
                        type="button"
                        className="btn-primary"
                        style={{ padding: '8px 16px', fontSize: '0.88rem' }}
                        onClick={() => openQuestion(m)}
                      >
                        <RotateCcw size={15} />
                        <span>重做這題贏回三星</span>
                      </button>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {redeemed.length > 0 && (
            <section>
              <h2 style={{ margin: '0 0 12px', fontSize: '1.15rem' }}>
                <Sparkles size={18} color="#df9423" style={{ verticalAlign: 'text-bottom' }} />{' '}
                已成功攻克的進步紀錄 ({redeemed.length})
              </h2>
              <div className="vault-list">
                {redeemed.map((m) => {
                  const passage = passages.find((p) => p.id === m.passageId);
                  const q = passage?.questions.find((item) => item.id === m.questionId);
                  return (
                    <div
                      key={m.id}
                      className="vault-item"
                      style={{ background: '#e3f4ef', borderColor: '#b5ded3' }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>
                          <CheckCircle2
                            size={16}
                            color="#1b7a6e"
                            style={{ verticalAlign: 'text-bottom', marginRight: 6 }}
                          />
                          <strong>《{m.passageTitle}》</strong> — {q?.prompt.split('\n')[0]}
                        </span>
                        <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#135c53' }}>
                          💎 已改錯成功
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
