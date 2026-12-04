import { useState, type ReactNode } from 'react';
import { ArrowLeft, Play, BookOpen, HelpCircle } from 'lucide-react';
import type { Passage, Question, StudentProgress } from '../types/curriculum';
import { GENRE_META } from '../types/curriculum';
import { PassageReader } from './PassageReader';
import { QuestionWorkshop } from './QuestionWorkshop';
import { CaseReport, type SolvedQuestionSummary } from './CaseReport';
import type { SpeechRate, VoiceMode } from '../utils/speech';

interface MissionPlayerProps {
  passage: Passage;
  initialQuestionIndex?: number;
  progress: StudentProgress;
  hasNextPassage: boolean;
  onUpdatePreferences: (patch: Partial<StudentProgress['preferences']>) => void;
  onRecordPredictionBonus: () => void;
  onRecordSharpEyesBadge: () => void;
  onRecordQuestionResult: (
    passage: Passage,
    question: Question,
    hadWrongAttempt: boolean,
  ) => void;
  onCompleteMission: (
    passage: Passage,
    results: SolvedQuestionSummary[],
  ) => {
    xpEarned: number;
    coinsEarned: number;
    newlyUnlockedBadges: string[];
  };
  onNextPassage: () => void;
  onExit: () => void;
  onSound: (effect: 'clue' | 'correct' | 'tryAgain' | 'fanfare' | 'click') => void;
}

export function MissionPlayer({
  passage,
  initialQuestionIndex = 0,
  progress,
  hasNextPassage,
  onUpdatePreferences,
  onRecordPredictionBonus,
  onRecordSharpEyesBadge,
  onRecordQuestionResult,
  onCompleteMission,
  onNextPassage,
  onExit,
  onSound,
}: MissionPlayerProps) {
  const [phase, setPhase] = useState<'briefing' | 'workspace' | 'report'>(
    initialQuestionIndex > 0 ? 'workspace' : 'briefing',
  );
  const [predictionChoice, setPredictionChoice] = useState<number | null>(null);
  const [predictionBonusGiven, setPredictionBonusGiven] = useState(false);

  const [questionIndex, setQuestionIndex] = useState(initialQuestionIndex);
  const [evidenceTapSatisfied, setEvidenceTapSatisfied] = useState(false);
  const [tapFeedback, setTapFeedback] = useState('');
  const [tapAttempts, setTapAttempts] = useState(0);
  const [highlightedEvidenceSentenceId, setHighlightedEvidenceSentenceId] =
    useState<string | null>(null);

  const [mobilePane, setMobilePane] = useState<'reader' | 'workshop'>('reader');
  const [results, setResults] = useState<SolvedQuestionSummary[]>([]);
  const [reportSummary, setReportSummary] = useState<{
    xpEarned: number;
    coinsEarned: number;
    newlyUnlockedBadges: string[];
  } | null>(null);

  const currentQuestion = passage.questions[questionIndex];
  const genreMeta = GENRE_META[passage.genre];

  const highlightKeywords = (prompt: string, keywords: string[]): ReactNode => {
    if (!keywords || keywords.length === 0) return prompt;
    const escaped = keywords
      .filter(Boolean)
      .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (escaped.length === 0) return prompt;
    const regex = new RegExp(`(${escaped.join('|')})`, 'g');
    return prompt.split(regex).map((part, idx) =>
      keywords.includes(part) ? (
        <span key={idx} className="kw-highlight">
          {part}
        </span>
      ) : (
        part
      ),
    );
  };

  const handleSelectPrediction = (idx: number) => {
    setPredictionChoice(idx);
    onSound('click');
    if (!predictionBonusGiven) {
      setPredictionBonusGiven(true);
      onRecordPredictionBonus();
    }
  };

  const handleStartWorkspace = () => {
    onSound('click');
    setPhase('workspace');
    setQuestionIndex(0);
    setEvidenceTapSatisfied(false);
    setHighlightedEvidenceSentenceId(null);
    setTapFeedback('');
    setTapAttempts(0);
    setResults([]);
  };

  const handleTapSentence = (paragraphIndex: number, sentenceId: string) => {
    if (!currentQuestion) return;

    if (sentenceId === currentQuestion.evidenceSentenceId) {
      setEvidenceTapSatisfied(true);
      setHighlightedEvidenceSentenceId(sentenceId);
      setTapFeedback('');
      onSound('clue');
      if (tapAttempts === 0) {
        onRecordSharpEyesBadge();
      }
      return;
    }

    setTapAttempts((n) => n + 1);
    onSound('tryAgain');

    if (paragraphIndex === currentQuestion.evidenceParagraph) {
      setTapFeedback(
        `很接近了！線索確實藏在第 ${paragraphIndex} 段裡，再點點看同一段的另一句話！`,
      );
    } else {
      setTapFeedback(
        `還沒中呢～先悄悄告訴你：這題的線索藏在第 ${currentQuestion.evidenceParagraph} 段，去那一段找找看！`,
      );
    }
  };

  const handleQuestionSolved = (res: SolvedQuestionSummary) => {
    setResults((prev) => {
      const exists = prev.some((item) => item.question.id === res.question.id);
      if (exists) return prev;
      return [...prev, res];
    });
    onRecordQuestionResult(passage, res.question, res.hadWrongAttempt);
  };

  const handleNextQuestion = () => {
    if (questionIndex + 1 < passage.questions.length) {
      setQuestionIndex((i) => i + 1);
      setEvidenceTapSatisfied(false);
      setHighlightedEvidenceSentenceId(null);
      setTapFeedback('');
      setTapAttempts(0);
    } else {
      const summary = onCompleteMission(passage, results);
      setReportSummary(summary);
      setPhase('report');
      onSound('fanfare');
    }
  };

  const handleReplay = () => {
    setPhase('briefing');
    setQuestionIndex(0);
    setResults([]);
    setReportSummary(null);
    setEvidenceTapSatisfied(false);
    setHighlightedEvidenceSentenceId(null);
    setTapFeedback('');
  };

  const evidenceTapActive =
    phase === 'workspace' &&
    Boolean(
      currentQuestion &&
        currentQuestion.type !== 'short-answer' &&
        currentQuestion.requireEvidenceTap &&
        !evidenceTapSatisfied,
    );

  return (
    <div>
      <div className="mission-topbar">
        <button type="button" className="btn-secondary" onClick={onExit}>
          <ArrowLeft size={16} />
          <span>返回任務版</span>
        </button>

        <div className="mission-phase-pills">
          <span
            className={`phase-pill ${
              phase === 'briefing' ? 'active' : 'done'
            }`}
          >
            1. 先審題與預測
          </span>
          <span
            className={`phase-pill ${
              phase === 'workspace'
                ? 'active'
                : phase === 'report'
                  ? 'done'
                  : ''
            }`}
          >
            2. 偵探閱讀尋線索
          </span>
          <span className={`phase-pill ${phase === 'report' ? 'active' : ''}`}>
            3. 破案結算
          </span>
        </div>
      </div>

      {phase === 'briefing' && (
        <section className="briefing-card" aria-label="讀前審題與預測">
          <div className="briefing-header">
            <img
              src={genreMeta.image}
              alt={genreMeta.label}
              className="briefing-thumb"
            />
            <div>
              <span
                className="mini-tag"
                style={{
                  backgroundColor: genreMeta.accent,
                  color: '#fff',
                  marginRight: 8,
                }}
              >
                第 {passage.weekNumber} 週・{genreMeta.label}
              </span>
              <span className="mini-tag">{passage.difficulty}</span>
              <h1 style={{ margin: '6px 0 4px', fontSize: '1.5rem' }}>
                《{passage.title}》
              </h1>
              <p style={{ margin: 0, color: '#5c554c' }}>{passage.subtitle}</p>
            </div>
          </div>

          <div className="strategy-callout">
            <h3>
              {passage.strategyFocus.badgeIcon} 本週偵探法寶：
              {passage.strategyFocus.name}
            </h3>
            <p>{passage.strategyFocus.intro}</p>
          </div>

          <div className="preview-questions-box">
            <h3>🔍 第一步：先審題，帶住問題關鍵字去讀文章！</h3>
            <p style={{ margin: '0 0 10px', fontSize: '0.88rem', color: '#5c554c' }}>
              做閱讀理解最厲害的秘訣，就是先看下面 5 題想問甚麼，再回文章找答案：
            </p>
            <ol className="preview-q-list">
              {passage.questions.map((q) => (
                <li key={q.id}>
                  {highlightKeywords(q.prompt.split('\n')[0], q.keywordsToHighlight)}
                </li>
              ))}
            </ol>
          </div>

          <div className="prediction-box">
            <h3>🔮 讀前熱身預測（選一個猜想即送 +10 XP！）</h3>
            <p style={{ margin: '0 0 10px', fontSize: '0.94rem' }}>
              {passage.predictionQuestion.prompt}
            </p>
            <div className="prediction-options">
              {passage.predictionQuestion.options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`prediction-opt ${
                    predictionChoice === idx ? 'selected' : ''
                  }`}
                  onClick={() => handleSelectPrediction(idx)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={handleStartWorkspace}
            >
              <Play size={18} />
              <span>帶上放大鏡，開始讀文章！</span>
            </button>
          </div>
        </section>
      )}

      {phase === 'workspace' && currentQuestion && (
        <div>
          <div className="mobile-pane-switch">
            <button
              type="button"
              className={`mode-tab-btn ${mobilePane === 'reader' ? 'active' : ''}`}
              onClick={() => setMobilePane('reader')}
            >
              <BookOpen size={15} style={{ verticalAlign: 'text-bottom', marginRight: 5 }} />
              看文章與線索
            </button>
            <button
              type="button"
              className={`mode-tab-btn ${mobilePane === 'workshop' ? 'active' : ''}`}
              onClick={() => setMobilePane('workshop')}
            >
              <HelpCircle size={15} style={{ verticalAlign: 'text-bottom', marginRight: 5 }} />
              答第 {questionIndex + 1} 題
            </button>
          </div>

          {tapFeedback && (
            <div className="wrong-nudge" style={{ marginBottom: 14 }}>
              🧭 {tapFeedback}
            </div>
          )}

          <div className="workspace-split">
            <div className={mobilePane === 'workshop' ? 'pane-hidden-mobile' : ''}>
              <PassageReader
                passage={passage}
                voiceMode={progress.preferences.voiceMode}
                speechRate={progress.preferences.speechRate}
                fontSize={progress.preferences.fontSize}
                fontFamily={progress.preferences.fontFamily}
                onChangeVoiceMode={(mode: VoiceMode) =>
                  onUpdatePreferences({ voiceMode: mode })
                }
                onChangeSpeechRate={(rate: SpeechRate) =>
                  onUpdatePreferences({ speechRate: rate })
                }
                onChangeFontSize={(size) => onUpdatePreferences({ fontSize: size })}
                onChangeFontFamily={(family) =>
                  onUpdatePreferences({ fontFamily: family })
                }
                evidenceTapActive={evidenceTapActive}
                highlightedEvidenceSentenceId={highlightedEvidenceSentenceId}
                onTapSentence={handleTapSentence}
              />
            </div>

            <div className={mobilePane === 'reader' ? 'pane-hidden-mobile' : ''}>
              <QuestionWorkshop
                passage={passage}
                question={currentQuestion}
                questionIndex={questionIndex}
                totalQuestions={passage.questions.length}
                customGeminiKey={progress.preferences.customGeminiKey}
                evidenceTapSatisfied={evidenceTapSatisfied}
                onEvidenceTapDone={() => {
                  setEvidenceTapSatisfied(true);
                  setTapFeedback('');
                }}
                onRevealEvidence={(sid) => setHighlightedEvidenceSentenceId(sid)}
                onQuestionSolved={handleQuestionSolved}
                onNextQuestion={handleNextQuestion}
                onSound={onSound}
              />
            </div>
          </div>
        </div>
      )}

      {phase === 'report' && reportSummary && (
        <CaseReport
          passage={passage}
          results={results}
          xpEarned={reportSummary.xpEarned}
          coinsEarned={reportSummary.coinsEarned}
          newlyUnlockedBadges={reportSummary.newlyUnlockedBadges}
          hasNextPassage={hasNextPassage}
          onNextPassage={onNextPassage}
          onReplay={handleReplay}
          onBackToBoard={onExit}
        />
      )}
    </div>
  );
}
