import type {
  CoachFeedback,
  ConnectorType,
  Genre,
  Passage,
  Question,
  ShortAnswerQuestion,
  SkillKey,
} from '../src/types/curriculum';
import { buildCoachPrompt, buildGeneratePassagePrompt, type CoachRequestPayload } from './prompts';
import { evaluateWithRubricFallback } from './rubricFallback';

interface CoachRequestBody extends CoachRequestPayload {
  requiredKeywords?: string[][];
}

interface GenerateRequestBody {
  genre?: Genre;
  topic?: string;
  strategyName?: string;
  difficulty?: '入門' | '小四標準' | '進階';
  weekNumber?: number;
}

function extractWorkersAiText(output: unknown): string | null {
  if (typeof output === 'string') return output;
  if (!output || typeof output !== 'object') return null;

  const record = output as {
    response?: unknown;
    choices?: Array<{ message?: { content?: unknown } }>;
  };

  if (typeof record.response === 'string' && record.response.trim()) {
    return record.response;
  }

  const chatContent = record.choices?.[0]?.message?.content;
  if (typeof chatContent === 'string' && chatContent.trim()) {
    return chatContent;
  }

  return null;
}

function extractJsonObject(raw: string): Record<string, unknown> | null {
  const cleaned = raw
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .trim()
    .replace(/^```(?:json)?/i, '')
    .replace(/```$/i, '')
    .trim();

  try {
    const parsed = JSON.parse(cleaned);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start !== -1 && end > start) {
      try {
        const sliced = JSON.parse(cleaned.slice(start, end + 1));
        if (sliced && typeof sliced === 'object' && !Array.isArray(sliced)) {
          return sliced as Record<string, unknown>;
        }
      } catch {
        return null;
      }
    }
  }
  return null;
}

async function callGeminiJson(
  apiKey: string,
  model: string,
  prompt: string,
): Promise<Record<string, unknown> | null> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model,
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.4,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error(
      JSON.stringify({
        event: 'gemini_http_error',
        status: res.status,
        detail: errText.slice(0, 240),
      }),
    );
    return null;
  }

  const data = (await res.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) return null;
  return extractJsonObject(text);
}

async function callWorkersAiJson(
  ai: Ai,
  prompt: string,
  preferFastModel = false,
): Promise<Record<string, unknown> | null> {
  const systemMsg =
    '只輸出合法的 JSON 物件，不要加任何解釋文字或 markdown 標記。全部使用香港繁體中文。';

  const runModel = async (
    model: '@cf/google/gemma-4-26b-a4b-it' | '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
  ): Promise<Record<string, unknown> | null> => {
    try {
      const result =
        model === '@cf/google/gemma-4-26b-a4b-it'
          ? await ai.run(model, {
              messages: [
                { role: 'system', content: systemMsg },
                { role: 'user', content: prompt },
              ],
              max_tokens: 2600,
              temperature: 0.4,
              chat_template_kwargs: { enable_thinking: false },
            })
          : await ai.run(model, {
              messages: [
                { role: 'system', content: systemMsg },
                { role: 'user', content: prompt },
              ],
              max_tokens: 2600,
              temperature: 0.4,
            });
      const text = extractWorkersAiText(result);
      if (text) {
        const parsed = extractJsonObject(text);
        if (parsed) return parsed;
        console.error(
          JSON.stringify({
            event: 'workers_ai_invalid_json',
            model,
            length: text.length,
            tail: text.slice(-120),
          }),
        );
      }
    } catch (err) {
      console.error(
        JSON.stringify({
          event: 'workers_ai_error',
          model,
          error: err instanceof Error ? err.message : String(err),
        }),
      );
    }
    return null;
  };

  const order: Array<
    '@cf/google/gemma-4-26b-a4b-it' | '@cf/meta/llama-3.3-70b-instruct-fp8-fast'
  > = preferFastModel
    ? ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', '@cf/google/gemma-4-26b-a4b-it']
    : ['@cf/google/gemma-4-26b-a4b-it', '@cf/meta/llama-3.3-70b-instruct-fp8-fast'];

  for (const model of order) {
    const parsed = await runModel(model);
    if (parsed) return parsed;
  }

  return null;
}

function normalizeCoachFeedback(
  raw: Record<string, unknown>,
  fallbackModelAnswer: string,
  provider: 'gemini' | 'workers-ai',
): CoachFeedback {
  const rawStars = Number(raw.stars);
  const stars: 1 | 2 | 3 = rawStars >= 3 ? 3 : rawStars === 2 ? 2 : 1;
  const passed = typeof raw.passed === 'boolean' ? raw.passed : stars >= 2;
  return {
    stars,
    passed,
    praise:
      typeof raw.praise === 'string' && raw.praise.trim()
        ? raw.praise.trim()
        : '你願意嘗試寫出自己的想法，很值得欣賞！',
    tip:
      typeof raw.tip === 'string' && raw.tip.trim()
        ? raw.tip.trim()
        : '記得套用「結論＋因為文中提到……」公式檢查自己的句子。',
    missingPoint:
      typeof raw.missingPoint === 'string' && raw.missingPoint.trim()
        ? raw.missingPoint.trim()
        : stars === 3
          ? '所有關鍵要點都齊全啦！'
          : '試著再從文章補上一個具體細節支持結論。',
    modelAnswer:
      typeof raw.modelAnswer === 'string' && raw.modelAnswer.trim()
        ? raw.modelAnswer.trim()
        : fallbackModelAnswer,
    strategyReminder:
      typeof raw.strategyReminder === 'string' && raw.strategyReminder.trim()
        ? raw.strategyReminder.trim()
        : '答題要同時有「直接回答」和「文中證據」喔！',
    provider,
  };
}

function sanitizeGeneratedPassage(
  raw: Record<string, unknown>,
  req: Required<GenerateRequestBody>,
): Passage | null {
  const rawParagraphs = Array.isArray(raw.paragraphs) ? raw.paragraphs : [];
  if (rawParagraphs.length < 2) return null;

  const customId = `custom-${Date.now().toString(36)}`;
  const paragraphs = rawParagraphs
    .slice(0, 6)
    .map((p, pIdx) => {
      if (typeof p === 'string') {
        const clean = p.trim();
        if (!clean) return { index: pIdx + 1, sentences: [] };
        const splitSentences = clean
          .split(/(?<=[。！？])/)
          .map((s) => s.trim())
          .filter(Boolean);
        const finalParts = splitSentences.length > 0 ? splitSentences : [clean];
        return {
          index: pIdx + 1,
          sentences: finalParts.map((text, sIdx) => ({
            id: `${customId}-p${pIdx + 1}-s${sIdx + 1}`,
            text,
            isTopicSentence: sIdx === 0 || sIdx === finalParts.length - 1,
          })),
        };
      }

      const pObj = (p && typeof p === 'object' ? p : {}) as Record<string, unknown>;
      const rawSentences = Array.isArray(pObj.sentences) ? pObj.sentences : [];
      const sentences = rawSentences
        .map((s, sIdx) => {
          const sObj = (s && typeof s === 'object' ? s : {}) as Record<string, unknown>;
          const text = typeof sObj.text === 'string' ? sObj.text.trim() : '';
          if (!text) return null;
          return {
            id: `${customId}-p${pIdx + 1}-s${sIdx + 1}`,
            text,
            isTopicSentence:
              typeof sObj.isTopicSentence === 'boolean' ? sObj.isTopicSentence : sIdx === 0,
          };
        })
        .filter((s): s is NonNullable<typeof s> => s !== null);

      return {
        index: pIdx + 1,
        sentences,
      };
    })
    .filter((p) => p.sentences.length > 0);

  if (paragraphs.length < 2) return null;

  const fullText = paragraphs
    .flatMap((p) => p.sentences.map((s) => s.text))
    .join('');

  const sentenceById = new Map<string, number>();
  paragraphs.forEach((p) => {
    p.sentences.forEach((s) => sentenceById.set(s.id, p.index));
  });

  const resolveEvidence = (
    rawPara: unknown,
    rawSentenceId: unknown,
    rawQuote: unknown,
    fallbackIdx: number,
  ): { evidenceParagraph: number; evidenceSentenceId: string } => {
    const pIdxNum = Number(rawPara);
    const targetPara =
      paragraphs.find((p) => p.index === pIdxNum) ??
      paragraphs[Math.min(fallbackIdx, paragraphs.length - 1)];

    if (typeof rawSentenceId === 'string' && sentenceById.has(rawSentenceId)) {
      return {
        evidenceParagraph: sentenceById.get(rawSentenceId)!,
        evidenceSentenceId: rawSentenceId,
      };
    }

    if (typeof rawQuote === 'string' && rawQuote.trim().length >= 3) {
      const q = rawQuote.trim();
      const snippet = q.slice(0, Math.min(8, q.length));
      const matched =
        targetPara.sentences.find((s) => s.text.includes(q)) ??
        targetPara.sentences.find((s) => s.text.includes(snippet));
      if (matched) {
        return {
          evidenceParagraph: targetPara.index,
          evidenceSentenceId: matched.id,
        };
      }
    }

    return {
      evidenceParagraph: targetPara.index,
      evidenceSentenceId: targetPara.sentences[0].id,
    };
  };

  const rawVocab = Array.isArray(raw.vocab) ? raw.vocab : [];
  const vocab = rawVocab
    .map((v) => {
      const obj = (v && typeof v === 'object' ? v : {}) as Record<string, unknown>;
      const word = typeof obj.word === 'string' ? obj.word.trim() : '';
      if (!word || !fullText.includes(word)) return null;
      return {
        word,
        radical: typeof obj.radical === 'string' && obj.radical.trim() ? obj.radical.trim() : word[0],
        radicalHint:
          typeof obj.radicalHint === 'string' && obj.radicalHint.trim()
            ? obj.radicalHint.trim()
            : '觀察部首偏旁，並結合前後句子猜測字義。',
        meaning:
          typeof obj.meaning === 'string' && obj.meaning.trim()
            ? obj.meaning.trim()
            : '結合上文下理理解這個詞語的意思。',
        contextTip:
          typeof obj.contextTip === 'string' && obj.contextTip.trim()
            ? obj.contextTip.trim()
            : '回到文章讀讀這個詞所在的前後句子。',
      };
    })
    .filter((v): v is NonNullable<typeof v> => v !== null)
    .slice(0, 5);

  const rawConnectors = Array.isArray(raw.connectors) ? raw.connectors : [];
  const validConnectorTypes = new Set<ConnectorType>(['cause', 'contrast', 'sequence', 'addition']);
  let connectors = rawConnectors
    .map((c) => {
      const obj = (c && typeof c === 'object' ? c : {}) as Record<string, unknown>;
      const phrase = typeof obj.phrase === 'string' ? obj.phrase.trim() : '';
      if (!phrase || !fullText.includes(phrase)) return null;
      const type: ConnectorType = validConnectorTypes.has(obj.type as ConnectorType)
        ? (obj.type as ConnectorType)
        : 'contrast';
      return {
        phrase,
        type,
        tip:
          typeof obj.tip === 'string' && obj.tip.trim()
            ? obj.tip.trim()
            : `留意「${phrase}」後面的重要線索！`,
      };
    })
    .filter((c): c is NonNullable<typeof c> => c !== null)
    .slice(0, 4);

  if (connectors.length === 0) {
    const autoList: Array<{ phrase: string; type: ConnectorType; tip: string }> = [
      { phrase: '然而', type: 'contrast', tip: '轉折雷達！「然而」後面往往藏著文章重點。' },
      { phrase: '但是', type: 'contrast', tip: '轉折雷達！留意「但是」後面的轉變。' },
      { phrase: '不過', type: 'contrast', tip: '轉折信號！注意前後內容的差異。' },
      { phrase: '因為', type: 'cause', tip: '因果信號！「因為」後面交代了事情原因。' },
      { phrase: '所以', type: 'cause', tip: '因果信號！「所以」後面引出最後結果。' },
      { phrase: '於是', type: 'sequence', tip: '承接信號！表示緊接著採取的行動。' },
    ];
    connectors = autoList.filter((item) => fullText.includes(item.phrase)).slice(0, 3);
  }

  const rawQuestions = Array.isArray(raw.questions) ? raw.questions : [];
  const validSkills = new Set<SkillKey>([
    'retrieval',
    'vocab',
    'connector',
    'mainIdea',
    'inference',
    'theme',
  ]);

  const questions: Question[] = [];
  rawQuestions.slice(0, 5).forEach((q, idx) => {
    const obj = (q && typeof q === 'object' ? q : {}) as Record<string, unknown>;
    const order = idx + 1;
    const skill: SkillKey = validSkills.has(obj.skill as SkillKey)
      ? (obj.skill as SkillKey)
      : order === 1
        ? 'retrieval'
        : order === 2
          ? 'vocab'
          : order === 3
            ? 'mainIdea'
            : order === 4
              ? 'inference'
              : 'theme';

    const ev = resolveEvidence(obj.evidenceParagraph, obj.evidenceSentenceId, obj.evidenceQuote, idx);
    const base = {
      id: `${customId}-q${order}`,
      order,
      skill,
      skillLabel:
        typeof obj.skillLabel === 'string' && obj.skillLabel.trim()
          ? obj.skillLabel.trim()
          : '綜合理解',
      prompt:
        typeof obj.prompt === 'string' && obj.prompt.trim()
          ? obj.prompt.trim()
          : `根據第 ${ev.evidenceParagraph} 段，請回答相關問題。`,
      keywordsToHighlight: Array.isArray(obj.keywordsToHighlight)
        ? obj.keywordsToHighlight.filter((k): k is string => typeof k === 'string' && k.trim().length > 0).slice(0, 4)
        : [],
      evidenceParagraph: ev.evidenceParagraph,
      evidenceSentenceId: ev.evidenceSentenceId,
      hintLevel1:
        typeof obj.hintLevel1 === 'string' && obj.hintLevel1.trim()
          ? obj.hintLevel1.trim()
          : `請回到第 ${ev.evidenceParagraph} 段細心尋找線索。`,
      strategyTip:
        typeof obj.strategyTip === 'string' && obj.strategyTip.trim()
          ? obj.strategyTip.trim()
          : '記得先審題圈關鍵字，再回到文章驗證線索句！',
    };

    const isShortAnswer = obj.type === 'short-answer' || order === 4;
    if (isShortAnswer) {
      const builderObj = (obj.builderBlocks && typeof obj.builderBlocks === 'object'
        ? obj.builderBlocks
        : {}) as Record<string, unknown>;
      const conclusions = Array.isArray(builderObj.conclusionChoices)
        ? builderObj.conclusionChoices.filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
        : [];
      const evidences = Array.isArray(builderObj.evidenceChoices)
        ? builderObj.evidenceChoices.filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
        : [];

      const modelAnswer =
        typeof obj.modelAnswer === 'string' && obj.modelAnswer.trim()
          ? obj.modelAnswer.trim()
          : '結合文中人物的行動與原因，完整寫出結論和文章依據。';

      const sa: ShortAnswerQuestion = {
        ...base,
        type: 'short-answer',
        formulaLabel:
          typeof obj.formulaLabel === 'string' && obj.formulaLabel.trim()
            ? obj.formulaLabel.trim()
            : '滿分公式：直接回答結論 ＋ 因為文中提到……',
        sentenceTemplate:
          typeof obj.sentenceTemplate === 'string' && obj.sentenceTemplate.trim()
            ? obj.sentenceTemplate.trim()
            : '我認為___，因為文中提到___。',
        builderBlocks: {
          conclusionChoices:
            conclusions.length >= 2
              ? conclusions.slice(0, 3)
              : [modelAnswer.slice(0, 26), '完全沒有根據的猜測', '與文章無關的想法'],
          evidenceChoices:
            evidences.length >= 2
              ? evidences.slice(0, 3)
              : [paragraphs[ev.evidenceParagraph - 1]?.sentences[0]?.text || modelAnswer, '隨便想像的理由'],
        },
        rubricPoints: Array.isArray(obj.rubricPoints)
          ? obj.rubricPoints.filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
          : ['清楚回應題目問題', '結合文章中的具體線索'],
        requiredKeywords: Array.isArray(obj.requiredKeywords)
          ? (obj.requiredKeywords as unknown[])
              .filter((g): g is string[] => Array.isArray(g))
              .map((g) => g.filter((s): s is string => typeof s === 'string' && s.length > 0))
              .filter((g) => g.length > 0)
          : [],
        modelAnswer,
      };
      questions.push(sa);
    } else {
      const optionsRaw = Array.isArray(obj.options)
        ? obj.options.filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
        : [];
      const options =
        optionsRaw.length >= 2
          ? optionsRaw.slice(0, 4)
          : ['符合文章內容的正確選項', '與原文相反的選項', '文章未提及的選項', '過度推論的選項'];
      const rawIdx = Number(obj.correctIndex);
      const correctIndex =
        Number.isInteger(rawIdx) && rawIdx >= 0 && rawIdx < options.length ? rawIdx : 0;

      questions.push({
        ...base,
        type: order === 1 ? 'clue-mc' : 'mc',
        requireEvidenceTap: order === 1,
        options,
        correctIndex,
      });
    }
  });

  if (questions.length < 3) return null;

  const strategyObj = (raw.strategyFocus && typeof raw.strategyFocus === 'object'
    ? raw.strategyFocus
    : {}) as Record<string, unknown>;
  const predObj = (raw.predictionQuestion && typeof raw.predictionQuestion === 'object'
    ? raw.predictionQuestion
    : {}) as Record<string, unknown>;
  const rewardObj = (raw.storyCardReward && typeof raw.storyCardReward === 'object'
    ? raw.storyCardReward
    : {}) as Record<string, unknown>;

  const title =
    typeof raw.title === 'string' && raw.title.trim() ? raw.title.trim() : '每週精選探索篇章';

  return {
    id: customId,
    weekNumber: req.weekNumber,
    isCustom: true,
    genre: req.genre,
    title,
    subtitle:
      typeof raw.subtitle === 'string' && raw.subtitle.trim()
        ? raw.subtitle.trim()
        : '帶上偵探放大鏡，一起找出文章背後的線索與道理！',
    readingMinutes: Number(raw.readingMinutes) > 0 ? Number(raw.readingMinutes) : 4,
    difficulty: req.difficulty,
    strategyFocus: {
      id: 'strategy-custom',
      name:
        typeof strategyObj.name === 'string' && strategyObj.name.trim()
          ? strategyObj.name.trim()
          : req.strategyName,
      badgeIcon:
        typeof strategyObj.badgeIcon === 'string' && strategyObj.badgeIcon.trim()
          ? strategyObj.badgeIcon.trim()
          : '✨',
      intro:
        typeof strategyObj.intro === 'string' && strategyObj.intro.trim()
          ? strategyObj.intro.trim()
          : typeof raw.strategyIntro === 'string' && raw.strategyIntro.trim()
            ? raw.strategyIntro.trim()
            : `運用「${req.strategyName}」，一步一步破解這篇專屬文章！`,
    },
    predictionQuestion: {
      prompt:
        typeof predObj.prompt === 'string' && predObj.prompt.trim()
          ? predObj.prompt.trim()
          : `看標題《${title}》，你猜這篇文章主要會講述甚麼內容？`,
      options:
        Array.isArray(predObj.options) && predObj.options.length >= 2
          ? predObj.options.filter((s): s is string => typeof s === 'string').slice(0, 3)
          : ['與標題相關的有趣故事或知識', '完全無關的冒險經歷', '一段旅遊廣告介紹'],
    },
    paragraphs,
    vocab,
    connectors,
    questions,
    storyCardReward: {
      title:
        typeof rewardObj.title === 'string' && rewardObj.title.trim()
          ? rewardObj.title.trim()
          : `${title}・偵探星卡`,
      summary:
        typeof rewardObj.summary === 'string' && rewardObj.summary.trim()
          ? rewardObj.summary.trim()
          : '成功完成 AI 專屬每週閱讀挑戰！',
      takeaway:
        typeof rewardObj.takeaway === 'string' && rewardObj.takeaway.trim()
          ? rewardObj.takeaway.trim()
          : `複習法寶：${req.strategyName}`,
    },
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname;

    try {
      if (pathname === '/api/health' && request.method === 'GET') {
        const serverKey = typeof env.GEMINI_API_KEY === 'string' ? env.GEMINI_API_KEY.trim() : '';
        const hasServerGeminiKey = serverKey.length > 0;
        const hasWorkersAi = Boolean(env.AI);
        console.log(
          JSON.stringify({
            event: 'health_check',
            hasServerGeminiKey,
            hasWorkersAi,
          }),
        );
        return Response.json({
          ok: true,
          hasServerGeminiKey,
          hasWorkersAi,
          model: env.GEMINI_MODEL || 'gemini-2.5-flash',
        });
      }

      if (pathname === '/api/coach' && request.method === 'POST') {
        const body = (await request.json()) as CoachRequestBody;
        if (!body || typeof body.studentAnswer !== 'string' || typeof body.questionPrompt !== 'string') {
          return Response.json({ error: '請求參數格式不正確' }, { status: 400 });
        }

        const headerKey = request.headers.get('X-Gemini-Key')?.trim() || '';
        const serverKey = typeof env.GEMINI_API_KEY === 'string' ? env.GEMINI_API_KEY.trim() : '';
        const geminiKey = headerKey || serverKey;
        const model = env.GEMINI_MODEL || 'gemini-2.5-flash';
        const prompt = buildCoachPrompt(body);

        if (geminiKey) {
          const geminiJson = await callGeminiJson(geminiKey, model, prompt);
          if (geminiJson) {
            const feedback = normalizeCoachFeedback(geminiJson, body.modelAnswer, 'gemini');
            console.log(
              JSON.stringify({
                event: 'coach_evaluated',
                provider: 'gemini',
                stars: feedback.stars,
              }),
            );
            return Response.json(feedback);
          }
        }

        if (env.AI) {
          const workersAiJson = await callWorkersAiJson(env.AI, prompt);
          if (workersAiJson) {
            const feedback = normalizeCoachFeedback(workersAiJson, body.modelAnswer, 'workers-ai');
            console.log(
              JSON.stringify({
                event: 'coach_evaluated',
                provider: 'workers-ai',
                stars: feedback.stars,
              }),
            );
            return Response.json(feedback);
          }
        }

        const fallback = evaluateWithRubricFallback({
          studentAnswer: body.studentAnswer,
          requiredKeywords: body.requiredKeywords,
          rubricPoints: Array.isArray(body.rubricPoints) ? body.rubricPoints : [],
          modelAnswer: body.modelAnswer || '',
          formulaLabel: body.formulaLabel,
        });
        console.log(
          JSON.stringify({
            event: 'coach_evaluated',
            provider: 'rubric',
            stars: fallback.stars,
          }),
        );
        return Response.json(fallback);
      }

      if (pathname === '/api/generate-passage' && request.method === 'POST') {
        const body = (await request.json()) as GenerateRequestBody;
        const validGenres = new Set<Genre>(['idiom', 'science', 'traditional', 'modern']);
        const req: Required<GenerateRequestBody> = {
          genre: validGenres.has(body.genre as Genre) ? (body.genre as Genre) : 'science',
          topic: typeof body.topic === 'string' ? body.topic.slice(0, 60) : '',
          strategyName:
            typeof body.strategyName === 'string' && body.strategyName.trim()
              ? body.strategyName.trim()
              : '先審題圈關鍵字＋連接詞雷達',
          difficulty:
            body.difficulty === '入門' || body.difficulty === '進階'
              ? body.difficulty
              : '小四標準',
          weekNumber: Number(body.weekNumber) >= 1 ? Number(body.weekNumber) : 9,
        };

        const headerKey = request.headers.get('X-Gemini-Key')?.trim() || '';
        const serverKey = typeof env.GEMINI_API_KEY === 'string' ? env.GEMINI_API_KEY.trim() : '';
        const geminiKey = headerKey || serverKey;
        const model = env.GEMINI_MODEL || 'gemini-2.5-flash';
        const prompt = buildGeneratePassagePrompt(req);

        if (geminiKey) {
          const raw = await callGeminiJson(geminiKey, model, prompt);
          if (raw) {
            const passage = sanitizeGeneratedPassage(raw, req);
            if (passage) {
              console.log(
                JSON.stringify({
                  event: 'passage_generated',
                  provider: 'gemini',
                  genre: req.genre,
                  title: passage.title,
                }),
              );
              return Response.json({ passage, provider: 'gemini' });
            }
          }
        }

        if (env.AI) {
          const raw = await callWorkersAiJson(env.AI, prompt, true);
          if (raw) {
            const passage = sanitizeGeneratedPassage(raw, req);
            if (passage) {
              console.log(
                JSON.stringify({
                  event: 'passage_generated',
                  provider: 'workers-ai',
                  genre: req.genre,
                  title: passage.title,
                }),
              );
              return Response.json({ passage, provider: 'workers-ai' });
            }
          }
        }

        return Response.json(
          {
            error:
              '目前 AI 出題服務未連線或暫時忙碌，請稍後再試，或在「家長專區」填寫你自己的 Gemini API Key。',
          },
          { status: 503 },
        );
      }

      if (pathname.startsWith('/api/')) {
        return Response.json({ error: 'Not Found' }, { status: 404 });
      }

      return new Response('Not Found', { status: 404 });
    } catch (error) {
      console.error(
        JSON.stringify({
          event: 'worker_unhandled_error',
          path: pathname,
          error: error instanceof Error ? error.message : String(error),
        }),
      );
      return Response.json({ error: '伺服器發生預期外錯誤，請稍後再試。' }, { status: 500 });
    }
  },
} satisfies ExportedHandler<Env>;
