import { Award, ArrowRight, RotateCcw, BookOpen } from 'lucide-react';
import type { Passage, Question } from '../types/curriculum';
import { SKILL_META } from '../types/curriculum';
import { BADGES } from '../data/badges';

export interface SolvedQuestionSummary {
  question: Question;
  starsEarned: number;
  hadWrongAttempt: boolean;
}

interface CaseReportProps {
  passage: Passage;
  results: SolvedQuestionSummary[];
  xpEarned: number;
  coinsEarned: number;
  newlyUnlockedBadges: string[];
  hasNextPassage: boolean;
  onNextPassage: () => void;
  onReplay: () => void;
  onBackToBoard: () => void;
}

export function CaseReport({
  passage,
  results,
  xpEarned,
  coinsEarned,
  newlyUnlockedBadges,
  hasNextPassage,
  onNextPassage,
  onReplay,
  onBackToBoard,
}: CaseReportProps) {
  const totalStars = results.reduce((acc, r) => acc + r.starsEarned, 0);
  const maxStars = results.length * 3;
  const badgeDefs = BADGES.filter((b) => newlyUnlockedBadges.includes(b.id));

  return (
    <section className="report-card" aria-label="案件破案報告">
      <div className="report-stars-big">
        {totalStars >= maxStars - 1 ? '🏆 🌟 🏆' : '🎉 🔍 ✨'}
      </div>
      <h2 style={{ margin: '0 0 6px', fontSize: '1.6rem' }}>
        破案成功！完成《{passage.title}》
      </h2>
      <p style={{ margin: 0, color: '#5c554c' }}>
        你成功運用「{passage.strategyFocus.name}」拆解了全部 {results.length} 道關卡！
      </p>

      <div className="report-rewards-row">
        <div className="reward-box">
          <div className="reward-num">
            {totalStars} / {maxStars} ★
          </div>
          <div className="reward-label">本篇星星總數</div>
        </div>
        <div className="reward-box">
          <div className="reward-num">+{xpEarned} XP</div>
          <div className="reward-label">偵探經驗值</div>
        </div>
        <div className="reward-box">
          <div className="reward-num">+{coinsEarned} 🪙</div>
          <div className="reward-label">偵探金幣</div>
        </div>
      </div>

      {badgeDefs.length > 0 && (
        <div
          style={{
            background: '#fff4db',
            border: '1px solid #ead08d',
            borderRadius: 16,
            padding: '12px 16px',
            marginBottom: 18,
          }}
        >
          <strong>🎖️ 新解鎖徽章：</strong>
          {badgeDefs.map((b) => `${b.icon} ${b.name}`).join('  ・  ')}
        </div>
      )}

      <div className="story-reward-banner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <Award size={18} color="#1b7a6e" />
          <strong>新收入故事卡：{passage.storyCardReward.title}</strong>
        </div>
        <p style={{ margin: '0 0 6px', fontSize: '0.94rem' }}>
          {passage.storyCardReward.summary}
        </p>
        <p style={{ margin: 0, fontSize: '0.88rem', color: '#135c53', fontWeight: 600 }}>
          💡 {passage.storyCardReward.takeaway}
        </p>
      </div>

      <div
        style={{
          textAlign: 'left',
          background: '#fbf8f1',
          border: '1px solid #e4dbca',
          borderRadius: 16,
          padding: '14px 18px',
          marginBottom: 22,
        }}
      >
        <strong style={{ display: 'block', marginBottom: 10 }}>
          📊 本次六大能力表現：
        </strong>
        {results.map((r, i) => (
          <div
            key={r.question.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '6px 0',
              borderBottom: i < results.length - 1 ? '1px solid #ebe2d0' : 'none',
              fontSize: '0.92rem',
            }}
          >
            <span>
              第 {i + 1} 題・{SKILL_META[r.question.skill].label}
            </span>
            <span style={{ color: '#df9423', fontWeight: 700 }}>
              {'★'.repeat(r.starsEarned)}
              {'☆'.repeat(3 - r.starsEarned)}
            </span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
        <button type="button" className="btn-secondary" onClick={onBackToBoard}>
          <BookOpen size={17} />
          <span>返回每週任務版</span>
        </button>

        <button type="button" className="btn-secondary" onClick={onReplay}>
          <RotateCcw size={17} />
          <span>重溫本篇衝三星</span>
        </button>

        {hasNextPassage && (
          <button type="button" className="btn-primary" onClick={onNextPassage}>
            <span>挑戰下一週案件</span>
            <ArrowRight size={17} />
          </button>
        )}
      </div>
    </section>
  );
}
