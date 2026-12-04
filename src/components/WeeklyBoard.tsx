import { useState } from 'react';
import { Play, RotateCcw, Sparkles, Clock, Award } from 'lucide-react';
import type { Genre, Passage, StudentProgress } from '../types/curriculum';
import { GENRE_META } from '../types/curriculum';

interface WeeklyBoardProps {
  passages: Passage[];
  progress: StudentProgress;
  onStartPassage: (passage: Passage) => void;
  onOpenStudio: () => void;
  onOpenDojo: () => void;
}

const GENRE_FILTERS: Array<{ key: 'all' | Genre; label: string }> = [
  { key: 'all', label: '全部篇章' },
  { key: 'idiom', label: '成語典故' },
  { key: 'science', label: '科學探索' },
  { key: 'traditional', label: '傳統故事' },
  { key: 'modern', label: '現代生活' },
];

export function WeeklyBoard({
  passages,
  progress,
  onStartPassage,
  onOpenStudio,
  onOpenDojo,
}: WeeklyBoardProps) {
  const [genreFilter, setGenreFilter] = useState<'all' | Genre>('all');

  const completedCount = passages.filter((p) => Boolean(progress.completions[p.id])).length;
  const nextSuggested =
    passages.find((p) => !progress.completions[p.id]) ?? passages[0];

  const visiblePassages =
    genreFilter === 'all'
      ? passages
      : passages.filter((p) => p.genre === genreFilter);

  return (
    <div>
      <section className="hero-banner">
        <img
          src="/images/detective-mascot.png"
          alt="小偵探晴晴與咕咕博士"
          className="hero-illustration"
        />
        <div className="hero-content">
          <h1>早安，{progress.detectiveName}！今天一起去文章裡尋寶吧</h1>
          <p>
            咕咕博士為你準備了每週一篇的偵探任務，涵蓋科學奧秘、成語典故、傳統智慧同香港生活故事。
            用對「先審題、搵線索、拼積木」三招，答閱讀理解再也不用靠估！
          </p>
          <div className="hero-actions">
            {nextSuggested && (
              <button
                type="button"
                className="btn-primary"
                onClick={() => onStartPassage(nextSuggested)}
              >
                <Play size={18} />
                <span>
                  {progress.completions[nextSuggested.id]
                    ? `再戰第 ${nextSuggested.weekNumber} 週：《${nextSuggested.title}》`
                    : `繼續第 ${nextSuggested.weekNumber} 週：《${nextSuggested.title}》`}
                </span>
              </button>
            )}
            <button type="button" className="btn-secondary" onClick={onOpenDojo}>
              <span>先去策略道場學法寶</span>
            </button>
            <span className="hero-progress-note">
              已完成 {completedCount} / {passages.length} 週案件
            </span>
          </div>
        </div>
      </section>

      <div className="section-toolbar">
        <div className="filter-pills" role="tablist" aria-label="文章體裁篩選">
          {GENRE_FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={genreFilter === f.key}
              className={`filter-pill ${genreFilter === f.key ? 'active' : ''}`}
              onClick={() => setGenreFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <button type="button" className="btn-gold" onClick={onOpenStudio}>
          <Sparkles size={17} />
          <span>用 AI 創造新一週文章</span>
        </button>
      </div>

      <section className="cases-grid" aria-label="每週閱讀任務列表">
        {visiblePassages.map((passage) => {
          const meta = GENRE_META[passage.genre];
          const comp = progress.completions[passage.id];
          return (
            <article key={passage.id} className="case-card">
              <div className="case-cover-wrap">
                <img
                  src={meta.image}
                  alt={meta.label}
                  className="case-cover"
                  loading="lazy"
                />
                <span className="case-week-tag">
                  第 {passage.weekNumber} 週{passage.isCustom ? ' ・AI自訂' : ''}
                </span>
                <span
                  className="case-genre-tag"
                  style={{ backgroundColor: meta.accent }}
                >
                  {meta.label}
                </span>
              </div>

              <div className="case-body">
                <h2 className="case-title">《{passage.title}》</h2>
                <p className="case-subtitle">{passage.subtitle}</p>

                <div className="case-strategy-chip">
                  <span>{passage.strategyFocus.badgeIcon}</span>
                  <span>法寶：{passage.strategyFocus.name}</span>
                </div>

                <div className="case-footer">
                  <div className="case-meta">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={13} /> 約 {passage.readingMinutes} 分鐘 ・ {passage.difficulty}
                    </span>
                    {comp ? (
                      <span className="stars-inline">
                        ★ {comp.bestStars} / {comp.maxStars} 顆星
                      </span>
                    ) : (
                      <span>尚未破案 ・ 5 關挑戰</span>
                    )}
                  </div>

                  <button
                    type="button"
                    className={comp ? 'btn-secondary' : 'btn-primary'}
                    style={{ padding: '8px 15px', fontSize: '0.88rem' }}
                    onClick={() => onStartPassage(passage)}
                  >
                    {comp ? <RotateCcw size={15} /> : <Play size={15} />}
                    <span>{comp ? '再次挑戰' : '開始破案'}</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="story-shelf">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <Award size={20} color="#df9423" />
          <h2>我的故事智慧收藏卡 ({progress.unlockedStoryCards.length} / {passages.length})</h2>
        </div>
        <p className="story-shelf-sub">
          每完成一週的偵探閱讀任務，就能解鎖一張專屬故事摘要與秘訣卡！
        </p>

        <div className="story-cards-grid">
          {passages.map((p) => {
            const unlocked = progress.unlockedStoryCards.includes(p.id);
            return (
              <div
                key={p.id}
                className={`story-card-item ${unlocked ? 'unlocked' : ''}`}
              >
                <h3>
                  {unlocked ? '🏅 ' : '🔒 '}
                  {unlocked ? p.storyCardReward.title : `第 ${p.weekNumber} 週・神秘檔案`}
                </h3>
                {unlocked ? (
                  <>
                    <p>{p.storyCardReward.summary}</p>
                    <div className="story-card-takeaway">
                      💡 {p.storyCardReward.takeaway}
                    </div>
                  </>
                ) : (
                  <p>完成《{p.title}》任務後即可解鎖這張故事卡！</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
