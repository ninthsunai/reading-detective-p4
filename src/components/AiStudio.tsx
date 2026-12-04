import { useState } from 'react';
import { Sparkles, Play } from 'lucide-react';
import type { Genre, Passage } from '../types/curriculum';
import { GENRE_META } from '../types/curriculum';
import { STRATEGY_GUIDES } from '../data/strategies';

interface AiStudioProps {
  nextWeekNumber: number;
  customGeminiKey: string;
  onPassageCreated: (passage: Passage) => void;
  onLaunchPassage: (passage: Passage) => void;
}

const TOPIC_SUGGESTIONS: Array<{ genre: Genre; topic: string }> = [
  { genre: 'modern', topic: '坐天星小輪過維港的微風' },
  { genre: 'science', topic: '為甚麼八爪魚有三顆心臟？' },
  { genre: 'idiom', topic: '刻舟求劍的啟示' },
  { genre: 'traditional', topic: '文彥博往樹洞灌水取球' },
  { genre: 'science', topic: '為甚麼冬天呼氣會看到白煙？' },
  { genre: 'modern', topic: '班級小農夫的向日葵日記' },
];

export function AiStudio({
  nextWeekNumber,
  customGeminiKey,
  onPassageCreated,
  onLaunchPassage,
}: AiStudioProps) {
  const [genre, setGenre] = useState<Genre>('science');
  const [topic, setTopic] = useState('');
  const [strategyName, setStrategyName] = useState(STRATEGY_GUIDES[0].title);
  const [difficulty, setDifficulty] = useState<'入門' | '小四標準' | '進階'>('小四標準');
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [generatedPassage, setGeneratedPassage] = useState<Passage | null>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setErrorMsg('');
    setGeneratedPassage(null);

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (customGeminiKey.trim()) {
        headers['X-Gemini-Key'] = customGeminiKey.trim();
      }

      const res = await fetch('/api/generate-passage', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          genre,
          topic,
          strategyName,
          difficulty,
          weekNumber: nextWeekNumber,
        }),
      });

      const data = (await res.json()) as {
        passage?: Passage;
        error?: string;
      };

      if (!res.ok || !data.passage) {
        setErrorMsg(
          data.error ||
            '暫時未能成功產生新文章，請檢查連線或到「家長專區」填寫 Gemini API Key。',
        );
        return;
      }

      setGeneratedPassage(data.passage);
      onPassageCreated(data.passage);
    } catch {
      setErrorMsg('網絡連線不穩，請稍後再試一次。');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div>
      <section className="page-header-box">
        <h1>✨ AI 魔法出題室｜每週都有新鮮香港小四文章</h1>
        <p>
          讀完第 1 至第 8 週後，只要揀選體裁同感興趣的主題，咕咕博士就會為你度身訂造一篇全新的香港繁體中文閱讀理解，連部首提示同 5 關題目一次過做好！
        </p>
      </section>

      <div className="studio-form-card">
        <div className="form-section">
          <span className="form-label">1. 選擇文章體裁：</span>
          <div className="filter-pills">
            {(Object.keys(GENRE_META) as Genre[]).map((g) => (
              <button
                key={g}
                type="button"
                className={`filter-pill ${genre === g ? 'active' : ''}`}
                onClick={() => setGenre(g)}
              >
                {GENRE_META[g].label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-section">
          <label htmlFor="ai-topic-input" className="form-label">
            2. 想讀甚麼主題？（可留空讓 AI 自動挑選，或點選下面靈感標籤）
          </label>
          <input
            id="ai-topic-input"
            type="text"
            className="text-input"
            placeholder="例如：香港濕地公園的彈塗魚、亡羊補牢、太空人怎樣在太空睡覺……"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
          <div className="starter-row" style={{ marginTop: 10 }}>
            {TOPIC_SUGGESTIONS.map((item) => (
              <button
                key={item.topic}
                type="button"
                className="starter-chip"
                onClick={() => {
                  setGenre(item.genre);
                  setTopic(item.topic);
                }}
              >
                💡 {item.topic}
              </button>
            ))}
          </div>
        </div>

        <div className="form-section">
          <label htmlFor="ai-strategy-select" className="form-label">
            3. 重點鍛鍊哪一招閱讀技巧？
          </label>
          <select
            id="ai-strategy-select"
            className="text-input"
            value={strategyName}
            onChange={(e) => setStrategyName(e.target.value)}
          >
            {STRATEGY_GUIDES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.icon} {s.title}
              </option>
            ))}
          </select>
        </div>

        <div className="form-section">
          <span className="form-label">4. 難度選擇：</span>
          <div className="filter-pills">
            {(['入門', '小四標準', '進階'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                className={`filter-pill ${difficulty === lvl ? 'active' : ''}`}
                onClick={() => setDifficulty(lvl)}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {errorMsg && (
          <div className="wrong-nudge" style={{ marginBottom: 14 }}>
            ⚠️ {errorMsg}
          </div>
        )}

        <button
          type="button"
          className="btn-gold"
          style={{ width: '100%' }}
          disabled={isGenerating}
          onClick={handleGenerate}
        >
          <Sparkles size={18} />
          <span>
            {isGenerating
              ? '咕咕博士正在撰寫第 ' + nextWeekNumber + ' 週新篇章與題目（約 15–30 秒，請稍候片刻）……'
              : `立即生成第 ${nextWeekNumber} 週專屬閱讀任務`}
          </span>
        </button>

        {generatedPassage && (
          <div className="story-reward-banner" style={{ marginTop: 18, marginBottom: 0 }}>
            <h3 style={{ margin: '0 0 6px' }}>
              🎉 創作完成：《{generatedPassage.title}》
            </h3>
            <p style={{ margin: '0 0 12px', fontSize: '0.92rem' }}>
              已自動加入「每週任務」書架第 {generatedPassage.weekNumber} 週，包含{' '}
              {generatedPassage.paragraphs.length} 個自然段、{generatedPassage.vocab.length}{' '}
              個部首詞卡及 {generatedPassage.questions.length} 道闖關題！
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onLaunchPassage(generatedPassage)}
            >
              <Play size={16} />
              <span>馬上開始挑戰這篇新文章</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
