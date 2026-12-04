import {
  BookOpen,
  Compass,
  Flame,
  Coins,
  Volume2,
  VolumeX,
  Sparkles,
  Archive,
  GraduationCap,
} from 'lucide-react';
import type { StudentProgress } from '../types/curriculum';
import { getRankInfo } from '../data/badges';

export type AppTab = 'weekly' | 'dojo' | 'vault' | 'studio' | 'parent';

interface HeaderBarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  progress: StudentProgress;
  onToggleSound: () => void;
}

export function HeaderBar({
  activeTab,
  onSelectTab,
  progress,
  onToggleSound,
}: HeaderBarProps) {
  const rank = getRankInfo(progress.xp);
  const unredeemedCount = progress.mistakeVault.filter((m) => !m.redeemed).length;

  return (
    <header className="top-header">
      <div className="header-inner">
        <div
          className="brand-group"
          role="button"
          tabIndex={0}
          onClick={() => onSelectTab('weekly')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') onSelectTab('weekly');
          }}
        >
          <img
            src="/images/detective-mascot.png"
            alt="小偵探閱讀學院徽章"
            className="brand-avatar"
          />
          <div>
            <div className="brand-title">小偵探閱讀學院</div>
            <div className="brand-subtitle">香港小四繁體中文・閱讀理解闖關</div>
          </div>
        </div>

        <div className="header-stats">
          <div className="rank-pill" title={rank.current.description}>
            <span>{rank.current.icon}</span>
            <div className="rank-text">
              <span className="rank-name">
                Lv.{rank.current.level} {rank.current.title}
              </span>
              <div className="xp-bar-track" aria-label={`經驗值 ${progress.xp}`}>
                <div
                  className="xp-bar-fill"
                  style={{ width: `${rank.progressPercent}%` }}
                />
              </div>
            </div>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#5c554c' }}>
              {progress.xp} XP
            </span>
          </div>

          <div className="stat-chip" title="連續閱讀天數">
            <Flame size={16} color="#d95d4a" />
            <span>{progress.streakDays} 天</span>
          </div>

          <div className="stat-chip" title="偵探金幣">
            <Coins size={16} color="#df9423" />
            <span>{progress.coins}</span>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleSound}
            aria-label={progress.preferences.soundMuted ? '開啟音效' : '靜音'}
            title={progress.preferences.soundMuted ? '開啟音效' : '靜音'}
          >
            {progress.preferences.soundMuted ? (
              <VolumeX size={17} />
            ) : (
              <Volume2 size={17} />
            )}
          </button>
        </div>
      </div>

      <nav className="nav-tabs" aria-label="主要導覽">
        <button
          type="button"
          className={`nav-tab ${activeTab === 'weekly' ? 'active' : ''}`}
          onClick={() => onSelectTab('weekly')}
        >
          <BookOpen size={17} />
          <span>每週任務</span>
        </button>

        <button
          type="button"
          className={`nav-tab ${activeTab === 'dojo' ? 'active' : ''}`}
          onClick={() => onSelectTab('dojo')}
        >
          <Compass size={17} />
          <span>策略道場</span>
        </button>

        <button
          type="button"
          className={`nav-tab ${activeTab === 'vault' ? 'active' : ''}`}
          onClick={() => onSelectTab('vault')}
        >
          <Archive size={17} />
          <span>錯題寶藏盒</span>
          {unredeemedCount > 0 && (
            <span className="nav-count-badge">{unredeemedCount}</span>
          )}
        </button>

        <button
          type="button"
          className={`nav-tab ${activeTab === 'studio' ? 'active' : ''}`}
          onClick={() => onSelectTab('studio')}
        >
          <Sparkles size={17} />
          <span>AI出題室</span>
        </button>

        <button
          type="button"
          className={`nav-tab ${activeTab === 'parent' ? 'active' : ''}`}
          onClick={() => onSelectTab('parent')}
        >
          <GraduationCap size={17} />
          <span>家長專區</span>
        </button>
      </nav>
    </header>
  );
}
