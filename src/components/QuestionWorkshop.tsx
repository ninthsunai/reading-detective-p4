import { useEffect, useState, type ReactNode } from 'react';
import { HelpCircle, Sparkles, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import type {
  CoachFeedback,
  MultipleChoiceQuestion,
  Passage,
  Question,
  ShortAnswerQuestion,
} from '../types/curriculum';
import { SKILL_META } from '../types/curriculum';

interface QuestionWorkshopProps {
  passage: Passage;
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  customGeminiKey: string;
  evidenceTapSatisfied: boolean;
  onEvidenceTapDone: () => void;
  onRevealEvidence: (sentenceId: string) => void;
  onQuestionSolved: (result: {
    question: Question;
    starsEarned: number;
    hadWrongAttempt: boolean;
  }) => void;
  onNextQuestion: () => void;
  onSound: (effect: 'clue' | 'correct' | 'tryAgain' | 'click') => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export function QuestionWorkshop({
  passage,
  question,
  questionIndex,
  totalQuestions,
  customGeminiKey,
  evidenceTapSatisfied,
  onEvidenceTapDone,
  onRevealEvidence,
  onQuestionSolved,
  onNextQuestion,
  onSound,
}: QuestionWorkshopProps) {
  const [hintLevel, setHintLevel] = useState<0 | 1 | 2>(0);
  const [wrongChoices, setWrongChoices] = useState<number[]>([]);
  const [hadWrongAttempt, setHadWrongAttempt] = useState(false);
  const [mcSolved, setMcSolved] = useState(false);
  const [wrongNudgeText, setWrongNudgeText] = useState('');

  // Short-answer state
  const [saMode, setSaMode] = useState<'builder' | 'free'>('builder');
  const [selectedConclusion, setSelectedConclusion] = useState('');
  const [selectedEvidence, setSelectedEvidence] = useState('');
  const [answerText, setAnswerText] = useState('');
  const [isCoaching, setIsCoaching] = useState(false);
  const [coachFeedback, setCoachFeedback] = useState<CoachFeedback | null>(null);
  const [saCompleted, setSaCompleted] = useState(false);

  useEffect(() => {
    setHintLevel(0);
    setWrongChoices([]);
    setHadWrongAttempt(false);
    setMcSolved(false);
    setWrongNudgeText('');
    setSaMode('builder');
    setSelectedConclusion('');
    setSelectedEvidence('');
    setAnswerText('');
    setIsCoaching(false);
    setCoachFeedback(null);
    setSaCompleted(false);
  }, [question.id]);

  useEffect(() => {
    if (question.type === 'short-answer' && saMode === 'builder') {
      if (selectedConclusion || selectedEvidence) {
        const part1 = selectedConclusion || '___';
        const part2 = selectedEvidence || '___';
        setAnswerText(`${part1}，因為${part2}。`);
      }
    }
  }, [question.type, saMode, selectedConclusion, selectedEvidence]);

  const highlightPromptKeywords = (prompt: string, keywords: string[]): ReactNode => {
    if (!keywords || keywords.length === 0) return prompt;
    const escaped = keywords
      .filter(Boolean)
      .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (escaped.length === 0) return prompt;
    const regex = new RegExp(`(${escaped.join('|')})`, 'g');
    const parts = prompt.split(regex);
    return parts.map((part, idx) =>
      keywords.includes(part) ? (
        <span key={idx} className="kw-highlight">
          {part}
        </span>
      ) : (
        part
      ),
    );
  };

  const handleHintClick = () => {
    if (hintLevel === 0) {
      setHintLevel(1);
      onSound('clue');
    } else if (hintLevel === 1) {
      setHintLevel(2);
      onRevealEvidence(question.evidenceSentenceId);
      onSound('clue');
    }
  };

  const handleMcSelect = (mcQ: MultipleChoiceQuestion, idx: number) => {
    if (mcSolved || wrongChoices.includes(idx)) return;

    if (idx === mcQ.correctIndex) {
      setMcSolved(true);
      setWrongNudgeText('');
      onRevealEvidence(mcQ.evidenceSentenceId);
      onSound('correct');
      const stars = hadWrongAttempt ? 2 : 3;
      onQuestionSolved({ question: mcQ, starsEarned: stars, hadWrongAttempt });
    } else {
      setWrongChoices((prev) => [...prev, idx]);
      setHadWrongAttempt(true);
      onSound('tryAgain');
      setWrongNudgeText(
        `唔緊要！這個選項跟文章意思有少少出入。建議先看第 ${mcQ.evidenceParagraph} 段再試一次！`,
      );
    }
  };

  const handleCoachSubmit = async (saQ: ShortAnswerQuestion) => {
    const trimmed = answerText.trim();
    if (!trimmed) return;

    setIsCoaching(true);
    try {
      const passageText = passage.paragraphs
        .map((p) => `第${p.index}段：${p.sentences.map((s) => s.text).join('')}`)
        .join('\n');

      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (customGeminiKey.trim()) {
        headers['X-Gemini-Key'] = customGeminiKey.trim();
      }

      const res = await fetch('/api/coach', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          passageTitle: passage.title,
          passageText,
          questionPrompt: saQ.prompt,
          skillLabel: saQ.skillLabel,
          formulaLabel: saQ.formulaLabel,
          rubricPoints: saQ.rubricPoints,
          requiredKeywords: saQ.requiredKeywords,
          modelAnswer: saQ.modelAnswer,
          studentAnswer: trimmed,
        }),
      });

      const data = (await res.json()) as CoachFeedback;
      setCoachFeedback(data);
      onRevealEvidence(saQ.evidenceSentenceId);

      if (data.stars >= 2) {
        onSound('correct');
      } else {
        onSound('tryAgain');
        setHadWrongAttempt(true);
      }

      if (!saCompleted && data.passed) {
        setSaCompleted(true);
        onQuestionSolved({
          question: saQ,
          starsEarned: data.stars,
          hadWrongAttempt: data.stars < 3,
        });
      }
    } catch {
      setCoachFeedback({
        stars: 2,
        passed: true,
        praise: '你很努力完成句子，方向不錯！',
        tip: '目前無法連線批改伺服器，請對照下面的參考滿分答案自我檢查喔！',
        missingPoint: saQ.rubricPoints[0] || '',
        modelAnswer: saQ.modelAnswer,
        strategyReminder: saQ.formulaLabel,
        provider: 'rubric',
      });
      if (!saCompleted) {
        setSaCompleted(true);
        onQuestionSolved({ question: saQ, starsEarned: 2, hadWrongAttempt: true });
      }
    } finally {
      setIsCoaching(false);
    }
  };

  const skillMeta = SKILL_META[question.skill];
  const needsClueTapFirst =
    question.type !== 'short-answer' &&
    Boolean(question.requireEvidenceTap) &&
    !evidenceTapSatisfied &&
    !mcSolved;

  return (
    <section className="workshop-panel" aria-label="偵探答題工作坊">
      <div className="q-progress-row">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <strong style={{ fontSize: '0.94rem' }}>
            第 {questionIndex + 1} / {totalQuestions} 題
          </strong>
          <div className="q-dots">
            {Array.from({ length: totalQuestions }).map((_, i) => (
              <span
                key={i}
                className={`q-dot ${
                  i < questionIndex ? 'done' : i === questionIndex ? 'current' : ''
                }`}
              />
            ))}
          </div>
        </div>

        <span className="skill-badge" style={{ backgroundColor: skillMeta.color }}>
          {question.skillLabel}
        </span>
      </div>

      <h3 className="question-prompt">
        {highlightPromptKeywords(question.prompt, question.keywordsToHighlight)}
      </h3>

      {question.type !== 'short-answer' && question.requireEvidenceTap && (
        <div className={`clue-step-box ${evidenceTapSatisfied ? 'found' : ''}`}>
          {evidenceTapSatisfied ? (
            <span>
              🔎 太棒了！你成功鎖定第 {question.evidenceParagraph} 段的線索句！現在可以選出正確答案了：
            </span>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span>
                🔎 <strong>尋線索第一步：</strong>先在左邊文章點一下藏有答案的那一句！（已高亮的黃色字就是你的題目關鍵字）
              </span>
              <button
                type="button"
                className="btn-secondary"
                style={{ alignSelf: 'flex-start', padding: '6px 12px', fontSize: '0.82rem' }}
                onClick={() => {
                  onRevealEvidence(question.evidenceSentenceId);
                  onEvidenceTapDone();
                  onSound('clue');
                }}
              >
                幫我直接標出線索句
              </button>
            </div>
          )}
        </div>
      )}

      <div className="hint-bar">
        <button
          type="button"
          className="tool-chip"
          onClick={handleHintClick}
          disabled={hintLevel >= 2}
        >
          <HelpCircle size={15} />
          <span>
            {hintLevel === 0
              ? '錦囊提示 1：搵段落'
              : hintLevel === 1
                ? '錦囊提示 2：閃亮線索句'
                : '已顯示線索句'}
          </span>
        </button>
      </div>

      {hintLevel >= 1 && (
        <div className="hint-box">
          💡 <strong>咕咕博士提示：</strong>
          {question.hintLevel1}
        </div>
      )}

      {question.type !== 'short-answer' ? (
        <>
          {wrongNudgeText && <div className="wrong-nudge">{wrongNudgeText}</div>}

          <div className="mc-options">
            {question.options.map((opt, idx) => {
              const isWrong = wrongChoices.includes(idx);
              const isCorrect = mcSolved && idx === question.correctIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={needsClueTapFirst || mcSolved || isWrong}
                  className={`mc-option-btn ${isWrong ? 'wrong' : ''} ${
                    isCorrect ? 'correct' : ''
                  }`}
                  onClick={() => handleMcSelect(question, idx)}
                >
                  <span className="mc-letter">{LETTERS[idx]}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {mcSolved && (
            <>
              <div className="strategy-feedback">
                <h4>
                  <CheckCircle2 size={16} style={{ verticalAlign: 'text-bottom', marginRight: 5 }} />
                  破案秘訣解說
                </h4>
                <p>{question.strategyTip}</p>
              </div>
              <button
                type="button"
                className="btn-primary"
                style={{ width: '100%' }}
                onClick={onNextQuestion}
              >
                <span>
                  {questionIndex + 1 === totalQuestions ? '完成任務・領取故事卡！' : '前往下一題'}
                </span>
                <ArrowRight size={18} />
              </button>
            </>
          )}
        </>
      ) : (
        <>
          <div className="formula-banner">🧱 {question.formulaLabel}</div>

          <div className="mode-toggle-tabs">
            <button
              type="button"
              className={`mode-tab-btn ${saMode === 'builder' ? 'active' : ''}`}
              onClick={() => setSaMode('builder')}
            >
              🧱 積木拼句模式（推薦）
            </button>
            <button
              type="button"
              className={`mode-tab-btn ${saMode === 'free' ? 'active' : ''}`}
              onClick={() => setSaMode('free')}
            >
              ✍️ 自由打字作答
            </button>
          </div>

          {saMode === 'builder' ? (
            <div>
              <div className="builder-group">
                <span className="builder-label">1. 先選「直接回答／結論」積木：</span>
                <div className="builder-chips">
                  {question.builderBlocks.conclusionChoices.map((choice, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`builder-chip ${
                        selectedConclusion === choice ? 'selected' : ''
                      }`}
                      onClick={() => {
                        onSound('click');
                        setSelectedConclusion(choice);
                      }}
                    >
                      {choice}
                    </button>
                  ))}
                </div>
              </div>

              <div className="builder-group">
                <span className="builder-label">2. 再選「文章中的原因／證據」積木：</span>
                <div className="builder-chips">
                  {question.builderBlocks.evidenceChoices.map((choice, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`builder-chip ${
                        selectedEvidence === choice ? 'selected' : ''
                      }`}
                      onClick={() => {
                        onSound('click');
                        setSelectedEvidence(choice);
                      }}
                    >
                      {choice}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="starter-row">
              {['我認為……，因為文中提到……', '從文中……可見，他是一個……的人', '因為……，所以結果……'].map(
                (starter) => (
                  <button
                    key={starter}
                    type="button"
                    className="starter-chip"
                    onClick={() =>
                      setAnswerText((prev) => (prev ? `${prev} ${starter}` : starter))
                    }
                  >
                    + {starter}
                  </button>
                ),
              )}
            </div>
          )}

          <label htmlFor="short-answer-input" className="builder-label">
            你的完整句子（可隨時手動修改潤飾）：
          </label>
          <textarea
            id="short-answer-input"
            className="answer-textarea"
            placeholder="在這裡拼出或寫下你的回答……"
            value={answerText}
            onChange={(e) => setAnswerText(e.target.value)}
          />

          <button
            type="button"
            className="btn-gold"
            style={{ width: '100%', marginBottom: 14 }}
            disabled={isCoaching || answerText.trim().length < 2}
            onClick={() => handleCoachSubmit(question)}
          >
            <Sparkles size={17} />
            <span>{isCoaching ? '咕咕博士細心批改中……' : '請咕咕博士批改'}</span>
          </button>

          {coachFeedback && (
            <div className="coach-feedback-card">
              <div className="coach-head">
                <div className="coach-stars" aria-label={`獲得 ${coachFeedback.stars} 顆星`}>
                  {'★'.repeat(coachFeedback.stars)}
                  {'☆'.repeat(3 - coachFeedback.stars)}
                  <span style={{ fontSize: '0.92rem', marginLeft: 8, color: '#26231f' }}>
                    {coachFeedback.stars === 3
                      ? '滿分三星神探！'
                      : coachFeedback.stars === 2
                        ? '不錯！就差一點點！'
                        : '再接再厲，加把勁！'}
                  </span>
                </div>
                <span className="provider-tag">
                  {coachFeedback.provider === 'gemini'
                    ? 'Gemini AI 導師'
                    : coachFeedback.provider === 'workers-ai'
                      ? 'Workers AI 導師'
                      : '智能評分小助手'}
                </span>
              </div>

              <p className="coach-line">
                <strong>🦉 讚賞：</strong>
                {coachFeedback.praise}
              </p>
              <p className="coach-line">
                <strong>✨ 建議：</strong>
                {coachFeedback.tip}
              </p>
              {coachFeedback.stars < 3 && (
                <p className="coach-line" style={{ color: '#8c2818' }}>
                  <strong>📌 還差這一點：</strong>
                  {coachFeedback.missingPoint}
                </p>
              )}

              <div className="coach-model-box">
                <strong>📖 參考滿分寫法：</strong>
                {coachFeedback.modelAnswer}
              </div>

              <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
                {coachFeedback.stars < 3 && (
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setCoachFeedback(null);
                      document.getElementById('short-answer-input')?.focus();
                    }}
                  >
                    <RotateCcw size={15} />
                    <span>修改再試衝三星</span>
                  </button>
                )}

                {coachFeedback.passed ? (
                  <button
                    type="button"
                    className="btn-primary"
                    style={{ flex: 1 }}
                    onClick={onNextQuestion}
                  >
                    <span>
                      {questionIndex + 1 === totalQuestions
                        ? '完成任務・領取故事卡！'
                        : '前往下一題'}
                    </span>
                    <ArrowRight size={17} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn-secondary"
                    style={{ flex: 1 }}
                    onClick={() => {
                      if (!saCompleted) {
                        setSaCompleted(true);
                        onQuestionSolved({
                          question,
                          starsEarned: 1,
                          hadWrongAttempt: true,
                        });
                      }
                      onNextQuestion();
                    }}
                  >
                    <span>先記進錯題寶藏盒，去下一題</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
