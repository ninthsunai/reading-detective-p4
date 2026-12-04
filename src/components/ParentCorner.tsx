import { useEffect, useState, type ChangeEvent } from 'react';
import { Download, Upload, RotateCcw, ExternalLink, KeyRound, CheckCircle2 } from 'lucide-react';
import type { StudentProgress } from '../types/curriculum';
import { SKILL_META } from '../types/curriculum';
import { BADGES } from '../data/badges';
import { CO_READING_STEPS, PARENT_RESOURCES } from '../data/parentResources';
import { exportProgressJson, getSkillAccuracyList } from '../utils/storage';

interface ParentCornerProps {
  progress: StudentProgress;
  onUpdateDetectiveName: (name: string) => void;
  onSaveCustomGeminiKey: (key: string) => void;
  onImportProgress: (jsonText: string) => boolean;
  onResetProgress: () => void;
}

export function ParentCorner({
  progress,
  onUpdateDetectiveName,
  onSaveCustomGeminiKey,
  onImportProgress,
  onResetProgress,
}: ParentCornerProps) {
  const [nameInput, setNameInput] = useState(progress.detectiveName);
  const [keyInput, setKeyInput] = useState(progress.preferences.customGeminiKey);
  const [statusMsg, setStatusMsg] = useState('');
  const [healthInfo, setHealthInfo] = useState<{
    hasServerGeminiKey?: boolean;
    hasWorkersAi?: boolean;
  } | null>(null);

  useEffect(() => {
    fetch('/api/health')
      .then((r) => r.json())
      .then((d: { hasServerGeminiKey?: boolean; hasWorkersAi?: boolean }) => setHealthInfo(d))
      .catch(() => setHealthInfo(null));
  }, []);

  const skillList = getSkillAccuracyList(progress.skillStats);
  const attemptedSkills = skillList.filter((s) => s.total > 0);
  const weakestTwo = attemptedSkills
    .filter((s) => s.accuracy < 90)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 2);

  const handleExport = () => {
    const dataStr = exportProgressJson(progress);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reading-detective-progress-${progress.lastActiveDate}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('學習進度檔案已匯出下載！');
  };

  const handleImport = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportProgress(String(reader.result || ''));
      setStatusMsg(ok ? '成功匯入學習進度紀錄！' : '檔案格式不正確，未能匯入。');
    };
    reader.readAsText(file);
  };

  return (
    <div>
      <section className="page-header-box">
        <h1>👨‍👩‍👧 家長專區｜能力診斷、親子伴讀策略與免費資源庫</h1>
        <p>
          結合香港教育局「讀寫支援策略」、祝新華「閱讀六層次」與台灣教育部《閱讀理解策略教學手冊》，協助你掌握女兒每項閱讀能力的強弱項。
        </p>
      </section>

      <div className="parent-grid">
        <section className="surface-card" style={{ padding: 22 }}>
          <h2 style={{ margin: '0 0 14px', fontSize: '1.16rem' }}>
            📊 六大閱讀理解能力雷達
          </h2>
          {skillList.map((item) => {
            const meta = SKILL_META[item.skill];
            return (
              <div key={item.skill} className="skill-bar-row">
                <div className="skill-bar-head">
                  <span>{meta.label}</span>
                  <span style={{ color: '#5c554c' }}>
                    {item.total > 0
                      ? `${item.accuracy}%（首次答對 ${progress.skillStats[item.skill].correct}/${item.total} 題）`
                      : '尚未作答'}
                  </span>
                </div>
                <div className="skill-bar-track">
                  <div
                    className="skill-bar-fill"
                    style={{
                      width: `${item.total > 0 ? item.accuracy : 0}%`,
                      backgroundColor: meta.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </section>

        <section className="surface-card" style={{ padding: 22 }}>
          <h2 style={{ margin: '0 0 12px', fontSize: '1.16rem' }}>
            💡 給爸爸媽媽的專屬伴讀建議
          </h2>
          {weakestTwo.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <p style={{ margin: 0, fontSize: '0.9rem', color: '#5c554c' }}>
                根據最近的答題紀錄，建議優先陪伴女兒強化以下兩個能力：
              </p>
              {weakestTwo.map((w) => {
                const meta = SKILL_META[w.skill];
                return (
                  <div
                    key={w.skill}
                    style={{
                      background: '#fff4db',
                      borderRadius: 12,
                      padding: '12px 14px',
                      border: '1px solid #ecd18e',
                    }}
                  >
                    <strong style={{ color: '#774d06' }}>
                      🎯 {meta.label}（目前正確率 {w.accuracy}%）
                    </strong>
                    <p style={{ margin: '5px 0 0', fontSize: '0.88rem', color: '#4d3a18' }}>
                      {meta.homeTip}
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {attemptedSkills.length > 0 && (
                <div
                  style={{
                    background: '#e3f4ef',
                    borderRadius: 12,
                    padding: '10px 14px',
                    border: '1px solid #b5ded3',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: '#135c53',
                  }}
                >
                  🌟 目前已完成的能力全部達 90% 以上，表現非常出色！繼續保持每日親子伴讀節奏：
                </div>
              )}
              {CO_READING_STEPS.map((s) => (
                <div
                  key={s.step}
                  style={{
                    background: '#fbf8f1',
                    borderRadius: 12,
                    padding: '10px 14px',
                    border: '1px solid #e4dbca',
                  }}
                >
                  <strong style={{ fontSize: '0.92rem', color: '#135c53' }}>
                    {s.step}
                  </strong>
                  <p style={{ margin: '4px 0 0', fontSize: '0.87rem', color: '#5c554c' }}>
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <section className="surface-card" style={{ padding: 22, marginBottom: 20 }}>
        <h2 style={{ margin: '0 0 12px', fontSize: '1.16rem' }}>
          🎖️ 偵探成就徽章牆 ({progress.unlockedBadges.length} / {BADGES.length})
        </h2>
        <div className="badges-grid">
          {BADGES.map((b) => {
            const unlocked = progress.unlockedBadges.includes(b.id);
            return (
              <div key={b.id} className={`badge-tile ${unlocked ? 'unlocked' : ''}`}>
                <div style={{ fontSize: '1.35rem', marginBottom: 4 }}>
                  {unlocked ? b.icon : '🔒'} {b.name}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#5c554c' }}>{b.description}</div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="surface-card" style={{ padding: 22, marginBottom: 20 }}>
        <h2 style={{ margin: '0 0 6px', fontSize: '1.16rem' }}>
          📚 精選香港／台灣小四閱讀理解免費及開源資源
        </h2>
        <p style={{ margin: '0 0 14px', fontSize: '0.9rem', color: '#5c554c' }}>
          以下為本應用設計時參考並實測的官方教材、親子策略手冊及開源工具，歡迎搭配日常共讀使用：
        </p>

        <div className="resources-grid">
          {PARENT_RESOURCES.map((res) => (
            <article key={res.id} className="resource-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <strong style={{ fontSize: '0.96rem' }}>{res.title}</strong>
                <span className="mini-tag" style={{ flexShrink: 0, height: 'fit-content' }}>
                  {res.region}
                </span>
              </div>
              <div style={{ fontSize: '0.8rem', color: '#1b7a6e', fontWeight: 600 }}>
                {res.org}
              </div>
              <p style={{ margin: 0, fontSize: '0.85rem', color: '#5c554c', flex: 1 }}>
                {res.description}
              </p>
              <div className="tag-row">
                {res.tags.map((t) => (
                  <span key={t} className="mini-tag">
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={res.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  fontSize: '0.86rem',
                  fontWeight: 700,
                  marginTop: 4,
                }}
              >
                <span>前往查看資源</span>
                <ExternalLink size={14} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="surface-card" style={{ padding: 22 }}>
        <h2 style={{ margin: '0 0 14px', fontSize: '1.16rem' }}>
          ⚙️ 偵探檔案設定與 AI 連線管理
        </h2>

        {healthInfo && (
          <p style={{ margin: '0 0 14px', fontSize: '0.88rem', color: '#135c53' }}>
            <CheckCircle2 size={15} style={{ verticalAlign: 'text-bottom', marginRight: 5 }} />
            雲端教練狀態：
            {healthInfo.hasServerGeminiKey || healthInfo.hasWorkersAi
              ? '已連接雲端 AI 導師（Gemini / Workers AI）及內置評分引擎'
              : '目前使用內置離線智能評分引擎（如需 AI 出題或更深入評語，可在下方填寫 Gemini API Key）'}
          </p>
        )}

        <div className="parent-grid" style={{ marginBottom: 14 }}>
          <div>
            <label htmlFor="detective-name-input" className="form-label">
              小偵探暱稱：
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                id="detective-name-input"
                type="text"
                className="text-input"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
              />
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  if (nameInput.trim()) {
                    onUpdateDetectiveName(nameInput.trim());
                    setStatusMsg('已更新偵探暱稱！');
                  }
                }}
              >
                儲存
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="custom-gemini-key" className="form-label">
              <KeyRound size={14} style={{ verticalAlign: 'text-bottom', marginRight: 4 }} />
              自訂 Gemini API Key（選填，只儲存在這部裝置瀏覽器）：
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                id="custom-gemini-key"
                type="password"
                className="text-input"
                placeholder="AIza...（留空則使用伺服器預設設定）"
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
              />
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  onSaveCustomGeminiKey(keyInput.trim());
                  setStatusMsg('已更新自訂 Gemini Key 設定！');
                }}
              >
                套用
              </button>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <button type="button" className="btn-secondary" onClick={handleExport}>
            <Download size={16} />
            <span>匯出進度備份 (JSON)</span>
          </button>

          <label className="btn-secondary" style={{ cursor: 'pointer' }}>
            <Upload size={16} />
            <span>匯入備份檔案</span>
            <input
              type="file"
              accept="application/json"
              style={{ display: 'none' }}
              onChange={handleImport}
            />
          </label>

          <button
            type="button"
            className="btn-secondary"
            style={{ color: '#9e2d1d', borderColor: '#e8b5ab' }}
            onClick={() => {
              if (window.confirm('確定要重設所有星星、XP 和錯題紀錄重新開始嗎？')) {
                onResetProgress();
                setStatusMsg('已重設全部進度紀錄。');
              }
            }}
          >
            <RotateCcw size={16} />
            <span>重設示範進度</span>
          </button>
        </div>

        {statusMsg && (
          <p style={{ margin: '12px 0 0', fontSize: '0.88rem', color: '#1b7a6e', fontWeight: 600 }}>
            ✅ {statusMsg}
          </p>
        )}
      </section>
    </div>
  );
}
