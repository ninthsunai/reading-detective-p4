export type VoiceMode = 'zh-HK' | 'zh-TW';
export type SpeechRate = 0.75 | 0.9 | 1.0;

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function pickVoice(mode: VoiceMode): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const preferences =
    mode === 'zh-HK'
      ? ['zh-HK', 'yue-HK', 'zh_HK', 'zh-TW', 'zh-CN', 'zh']
      : ['zh-TW', 'zh_TW', 'zh-CN', 'zh-HK', 'zh'];

  for (const tag of preferences) {
    const exact = voices.find((v) => v.lang.toLowerCase() === tag.toLowerCase());
    if (exact) return exact;
    const prefix = voices.find((v) =>
      v.lang.toLowerCase().startsWith(tag.toLowerCase()),
    );
    if (prefix) return prefix;
  }
  return null;
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
}

export function speakParagraphList(
  items: Array<{ index: number; text: string }>,
  options: {
    voiceMode: VoiceMode;
    rate: SpeechRate;
    onParagraphStart?: (paragraphIndex: number) => void;
    onComplete?: () => void;
    onError?: () => void;
  },
): () => void {
  if (!isSpeechSupported() || items.length === 0) {
    options.onComplete?.();
    return () => {};
  }

  let cancelled = false;
  window.speechSynthesis.cancel();

  const speakNext = (cursor: number) => {
    if (cancelled || cursor >= items.length) {
      if (!cancelled) options.onComplete?.();
      return;
    }

    const current = items[cursor];
    const utterance = new SpeechSynthesisUtterance(current.text);
    utterance.lang = options.voiceMode;
    utterance.rate = options.rate;
    utterance.pitch = 1.03;

    const voice = pickVoice(options.voiceMode);
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => {
      if (!cancelled) {
        options.onParagraphStart?.(current.index);
      }
    };

    utterance.onend = () => {
      if (!cancelled) {
        speakNext(cursor + 1);
      }
    };

    utterance.onerror = () => {
      if (!cancelled) {
        options.onError?.();
      }
    };

    window.speechSynthesis.speak(utterance);
  };

  speakNext(0);

  return () => {
    cancelled = true;
    window.speechSynthesis.cancel();
  };
}
