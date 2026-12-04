import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Volume2, Square, Highlighter, Sparkles, Target, Compass } from 'lucide-react';
import type {
  ConnectorHighlight,
  Passage,
  VocabCard,
} from '../types/curriculum';
import {
  isSpeechSupported,
  speakParagraphList,
  stopSpeaking,
  type SpeechRate,
  type VoiceMode,
} from '../utils/speech';

interface PassageReaderProps {
  passage: Passage;
  voiceMode: VoiceMode;
  speechRate: SpeechRate;
  fontSize: 'md' | 'lg' | 'xl';
  fontFamily: 'sans' | 'serif';
  onChangeVoiceMode: (mode: VoiceMode) => void;
  onChangeSpeechRate: (rate: SpeechRate) => void;
  onChangeFontSize: (size: 'md' | 'lg' | 'xl') => void;
  onChangeFontFamily: (family: 'sans' | 'serif') => void;
  evidenceTapActive: boolean;
  highlightedEvidenceSentenceId: string | null;
  onTapSentence?: (paragraphIndex: number, sentenceId: string) => void;
}

export function PassageReader({
  passage,
  voiceMode,
  speechRate,
  fontSize,
  fontFamily,
  onChangeVoiceMode,
  onChangeSpeechRate,
  onChangeFontSize,
  onChangeFontFamily,
  evidenceTapActive,
  highlightedEvidenceSentenceId,
  onTapSentence,
}: PassageReaderProps) {
  const [showVocab, setShowVocab] = useState(true);
  const [showConnectors, setShowConnectors] = useState(false);
  const [showTopicSentences, setShowTopicSentences] = useState(false);
  const [highlighterMode, setHighlighterMode] = useState(false);
  const [userHighlights, setUserHighlights] = useState<Record<string, boolean>>({});
  const [activeVocab, setActiveVocab] = useState<VocabCard | null>(null);
  const [activeConnector, setActiveConnector] = useState<ConnectorHighlight | null>(null);
  const [speakingPara, setSpeakingPara] = useState<number | null>(null);

  const stopSpeechRef = useRef<(() => void) | null>(null);
  const sentenceRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  useEffect(() => {
    return () => {
      stopSpeechRef.current?.();
      stopSpeaking();
    };
  }, [passage.id]);

  useEffect(() => {
    setActiveVocab(null);
    setActiveConnector(null);
    setUserHighlights({});
    setSpeakingPara(null);
  }, [passage.id]);

  useEffect(() => {
    if (highlightedEvidenceSentenceId) {
      const el = sentenceRefs.current[highlightedEvidenceSentenceId];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [highlightedEvidenceSentenceId]);

  const handleSpeakAll = () => {
    if (speakingPara !== null) {
      stopSpeechRef.current?.();
      stopSpeechRef.current = null;
      setSpeakingPara(null);
      return;
    }

    const list = passage.paragraphs.map((p) => ({
      index: p.index,
      text: p.sentences.map((s) => s.text).join(''),
    }));

    stopSpeechRef.current = speakParagraphList(list, {
      voiceMode,
      rate: speechRate,
      onParagraphStart: (idx) => setSpeakingPara(idx),
      onComplete: () => setSpeakingPara(null),
      onError: () => setSpeakingPara(null),
    });
  };

  const handleSpeakParagraph = (paraIndex: number, text: string) => {
    if (speakingPara === paraIndex) {
      stopSpeechRef.current?.();
      stopSpeechRef.current = null;
      setSpeakingPara(null);
      return;
    }
    stopSpeechRef.current?.();
    stopSpeechRef.current = speakParagraphList([{ index: paraIndex, text }], {
      voiceMode,
      rate: speechRate,
      onParagraphStart: (idx) => setSpeakingPara(idx),
      onComplete: () => setSpeakingPara(null),
      onError: () => setSpeakingPara(null),
    });
  };

  const renderAnnotatedText = (text: string): ReactNode => {
    type TokenMatch = {
      start: number;
      end: number;
      kind: 'vocab' | 'connector';
      label: string;
      vocab?: VocabCard;
      connector?: ConnectorHighlight;
    };

    const matches: TokenMatch[] = [];

    if (showVocab) {
      for (const v of passage.vocab) {
        let idx = text.indexOf(v.word);
        while (idx !== -1) {
          matches.push({
            start: idx,
            end: idx + v.word.length,
            kind: 'vocab',
            label: v.word,
            vocab: v,
          });
          idx = text.indexOf(v.word, idx + v.word.length);
        }
      }
    }

    if (showConnectors) {
      for (const c of passage.connectors) {
        let idx = text.indexOf(c.phrase);
        while (idx !== -1) {
          matches.push({
            start: idx,
            end: idx + c.phrase.length,
            kind: 'connector',
            label: c.phrase,
            connector: c,
          });
          idx = text.indexOf(c.phrase, idx + c.phrase.length);
        }
      }
    }

    if (matches.length === 0) return text;

    matches.sort((a, b) => a.start - b.start || b.end - a.end);
    const nonOverlapping: TokenMatch[] = [];
    let lastEnd = 0;
    for (const m of matches) {
      if (m.start >= lastEnd) {
        nonOverlapping.push(m);
        lastEnd = m.end;
      }
    }

    const parts: ReactNode[] = [];
    let cursor = 0;
    nonOverlapping.forEach((m, i) => {
      if (m.start > cursor) {
        parts.push(text.slice(cursor, m.start));
      }
      if (m.kind === 'vocab' && m.vocab) {
        const vocabCard = m.vocab;
        parts.push(
          <span
            key={`tok-${i}-${m.start}`}
            role="button"
            tabIndex={0}
            className="vocab-token"
            title="點擊查看部首與詞義"
            onClick={(e) => {
              e.stopPropagation();
              setActiveConnector(null);
              setActiveVocab(vocabCard);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.stopPropagation();
                setActiveConnector(null);
                setActiveVocab(vocabCard);
              }
            }}
          >
            {m.label}
          </span>,
        );
      } else if (m.kind === 'connector' && m.connector) {
        const connCard = m.connector;
        parts.push(
          <span
            key={`tok-${i}-${m.start}`}
            role="button"
            tabIndex={0}
            className="connector-token"
            title="點擊查看連接詞提示"
            onClick={(e) => {
              e.stopPropagation();
              setActiveVocab(null);
              setActiveConnector(connCard);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.stopPropagation();
                setActiveVocab(null);
                setActiveConnector(connCard);
              }
            }}
          >
            {m.label}
          </span>,
        );
      }
      cursor = m.end;
    });
    if (cursor < text.length) {
      parts.push(text.slice(cursor));
    }
    return parts;
  };

  return (
    <section className="reader-panel" aria-label="文章閱讀區">
      <div className="reader-toolbar">
        <div className="toolbar-row">
          {isSpeechSupported() && (
            <>
              <button
                type="button"
                className={`tool-chip ${speakingPara !== null ? 'active' : ''}`}
                onClick={handleSpeakAll}
              >
                {speakingPara !== null ? <Square size={14} /> : <Volume2 size={14} />}
                <span>{speakingPara !== null ? '停止朗讀' : '朗讀全文'}</span>
              </button>

              <select
                aria-label="選擇朗讀語音"
                className="tool-select"
                value={voiceMode}
                onChange={(e) => onChangeVoiceMode(e.target.value as VoiceMode)}
              >
                <option value="zh-HK">粵語朗讀</option>
                <option value="zh-TW">普通話朗讀</option>
              </select>

              <select
                aria-label="選擇朗讀速度"
                className="tool-select"
                value={String(speechRate)}
                onChange={(e) => onChangeSpeechRate(Number(e.target.value) as SpeechRate)}
              >
                <option value="0.75">慢速 0.75x</option>
                <option value="0.9">適中 0.9x</option>
                <option value="1">正常 1.0x</option>
              </select>
            </>
          )}

          <select
            aria-label="選擇字體大小"
            className="tool-select"
            value={fontSize}
            onChange={(e) => onChangeFontSize(e.target.value as 'md' | 'lg' | 'xl')}
          >
            <option value="md">字體：中</option>
            <option value="lg">字體：大</option>
            <option value="xl">字體：特大</option>
          </select>

          <button
            type="button"
            className={`tool-chip ${fontFamily === 'serif' ? 'active' : ''}`}
            onClick={() => onChangeFontFamily(fontFamily === 'sans' ? 'serif' : 'sans')}
          >
            <span>{fontFamily === 'serif' ? '明體／書本字體' : '標準黑體'}</span>
          </button>
        </div>

        <div className="toolbar-row">
          <button
            type="button"
            className={`tool-chip ${showVocab ? 'active-gold' : ''}`}
            onClick={() => setShowVocab((v) => !v)}
          >
            <Sparkles size={14} />
            <span>生字部首提示</span>
          </button>

          <button
            type="button"
            className={`tool-chip ${showConnectors ? 'active' : ''}`}
            onClick={() => setShowConnectors((v) => !v)}
          >
            <Compass size={14} />
            <span>連接詞雷達</span>
          </button>

          <button
            type="button"
            className={`tool-chip ${showTopicSentences ? 'active' : ''}`}
            onClick={() => setShowTopicSentences((v) => !v)}
          >
            <Target size={14} />
            <span>首尾句探測器</span>
          </button>

          <button
            type="button"
            className={`tool-chip ${highlighterMode ? 'active-gold' : ''}`}
            onClick={() => setHighlighterMode((v) => !v)}
          >
            <Highlighter size={14} />
            <span>偵探螢光筆</span>
          </button>
        </div>
      </div>

      {evidenceTapActive && (
        <div className="evidence-tap-banner">
          <span>🔎</span>
          <span>
            尋線索時間！請在下方文章直接點擊你認為藏有答案的那一句話。
          </span>
        </div>
      )}

      <div className="passage-title-block">
        <h2>《{passage.title}》</h2>
        <p>{passage.subtitle}（點擊段落編號可單段朗讀）</p>
      </div>

      <div className={`passage-body font-${fontFamily} size-${fontSize}`}>
        {passage.paragraphs.map((para) => {
          const paraFullText = para.sentences.map((s) => s.text).join('');
          return (
            <div
              key={para.index}
              className={`passage-paragraph ${
                speakingPara === para.index ? 'reading-active' : ''
              }`}
            >
              <button
                type="button"
                className="para-num"
                title={`朗讀第 ${para.index} 段`}
                onClick={() => handleSpeakParagraph(para.index, paraFullText)}
              >
                {para.index}
              </button>

              {para.sentences.map((sentence) => {
                const isEvidence = highlightedEvidenceSentenceId === sentence.id;
                const isUserHl = Boolean(userHighlights[sentence.id]);
                const isTopic = showTopicSentences && Boolean(sentence.isTopicSentence);
                const isInteractive = evidenceTapActive || highlighterMode;

                const handleClick = () => {
                  if (evidenceTapActive && onTapSentence) {
                    onTapSentence(para.index, sentence.id);
                    return;
                  }
                  if (highlighterMode) {
                    setUserHighlights((prev) => ({
                      ...prev,
                      [sentence.id]: !prev[sentence.id],
                    }));
                  }
                };

                return (
                  <span
                    key={sentence.id}
                    ref={(el) => {
                      sentenceRefs.current[sentence.id] = el;
                    }}
                    onClick={handleClick}
                    className={[
                      'sentence-span',
                      isInteractive ? 'tap-target' : '',
                      isUserHl ? 'user-highlighted' : '',
                      isTopic ? 'topic-marked' : '',
                      isEvidence ? 'evidence-found' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {renderAnnotatedText(sentence.text)}
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>

      {activeVocab && (
        <div className="popover-card" role="dialog" aria-label="詞語部首卡">
          <div className="popover-head">
            <strong>
              🪄 生字解碼：{activeVocab.word}（部首：{activeVocab.radical}）
            </strong>
            <button
              type="button"
              className="popover-close"
              onClick={() => setActiveVocab(null)}
            >
              關閉 ✕
            </button>
          </div>
          <p style={{ margin: '0 0 6px', fontSize: '0.92rem' }}>
            <strong>詞義：</strong>
            {activeVocab.meaning}
          </p>
          <p style={{ margin: '0 0 6px', fontSize: '0.88rem', color: '#5c4314' }}>
            <strong>部首秘訣：</strong>
            {activeVocab.radicalHint}
          </p>
          <p style={{ margin: 0, fontSize: '0.88rem', color: '#5c4314' }}>
            <strong>上文下理：</strong>
            {activeVocab.contextTip}
          </p>
        </div>
      )}

      {activeConnector && (
        <div className="popover-card connector-card" role="dialog" aria-label="連接詞提示卡">
          <div className="popover-head">
            <strong>⚡ 連接詞雷達：「{activeConnector.phrase}」</strong>
            <button
              type="button"
              className="popover-close"
              onClick={() => setActiveConnector(null)}
            >
              關閉 ✕
            </button>
          </div>
          <p style={{ margin: 0, fontSize: '0.92rem' }}>{activeConnector.tip}</p>
        </div>
      )}
    </section>
  );
}
