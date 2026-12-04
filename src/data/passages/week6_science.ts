import type { Passage } from '../../types/curriculum';

export const week6Science: Passage = {
  id: 'week-6-science',
  weekNumber: 6,
  genre: 'science',
  title: '為甚麼天空是藍色的？',
  subtitle: '陽光明明係無色透明，點解抬頭望天會見到一片蔚藍？',
  readingMinutes: 5,
  difficulty: '小四標準',
  strategyFocus: {
    id: 'strategy-vocab',
    name: '說明文事實定位＋部首猜詞術',
    badgeIcon: '🪄',
    intro: '科學說明文常用比喻（例如「像海浪一樣」）來解釋抽象概念，讀懂比喻和部首就能輕鬆明白科學原理！',
  },
  predictionQuestion: {
    prompt: '晴天時天空總是藍藍的，你覺得這跟太陽和大氣層裡的空氣有甚麼關係？',
    options: [
      '天空被大海的顏色映照成藍色',
      '陽光裡藏著七種顏色，空氣把藍光散開到整個天空',
      '大氣層裡有很多藍色的顏料氣體',
    ],
  },
  paragraphs: [
    {
      index: 1,
      sentences: [
        {
          id: 'w6-p1-s1',
          text: '晴朗的白天，當我們抬頭仰望天際，總會看見一片清澈迷人的蔚藍色。',
          isTopicSentence: true,
        },
        {
          id: 'w6-p1-s2',
          text: '可是，空氣既沒有顏色，地球上的海水也不會飛上雲端把天空染藍，這片藍色究竟從何而來呢？',
        },
      ],
    },
    {
      index: 2,
      sentences: [
        {
          id: 'w6-p2-s1',
          text: '要解開這個謎團，首先要認識太陽光的秘密。',
          isTopicSentence: true,
        },
        {
          id: 'w6-p2-s2',
          text: '太陽光看起來像是白色或透明的，其實它是由紅、橙、黃、綠、藍、靛、紫七種顏色的光線混合而成的。',
        },
        {
          id: 'w6-p2-s3',
          text: '這七種光線像波浪一樣往前傳播，不過它們的「步幅」各不相同：紅光和橙光的波長較長，像大步跨過去的巨人；而藍光的波長較短，像活潑跳躍的小精靈。',
        },
      ],
    },
    {
      index: 3,
      sentences: [
        {
          id: 'w6-p3-s1',
          text: '當太陽光穿過包圍地球的大氣層時，會撞上無數微小的空氣分子和塵埃。',
        },
        {
          id: 'w6-p3-s2',
          text: '波長較長的紅光和黃光，能夠輕鬆跨過這些小阻礙，繼續筆直向前走。',
        },
        {
          id: 'w6-p3-s3',
          text: '相反，波長較短的藍光一撞到空氣分子，就會立刻被彈向四面八方，這種現象在科學上稱為「散射」。',
          isTopicSentence: true,
        },
        {
          id: 'w6-p3-s4',
          text: '因為藍光散射得特別厲害，整個天空便被四處飛散的藍光填滿，令我們看見一片蔚藍。',
        },
      ],
    },
    {
      index: 4,
      sentences: [
        {
          id: 'w6-p4-s1',
          text: '既然藍光被散射成天空的顏色，那黃昏時的天空為甚麼又常常變成橙紅色呢？',
          isTopicSentence: true,
        },
        {
          id: 'w6-p4-s2',
          text: '原來，到了傍晚太陽斜斜地靠近地平線，陽光穿過大氣層的路程變得長得多。',
        },
        {
          id: 'w6-p4-s3',
          text: '藍光在半路上幾乎散射耗盡了，唯有穿透力強、波長較長的紅光和橙光順利抵達我們的眼睛，於是便染紅了晚霞。',
        },
      ],
    },
  ],
  vocab: [
    {
      word: '仰望',
      radical: '亻',
      radicalHint: '「仰」指抬起頭往上，「望」指往遠處看，合起來就是抬頭往高處看。',
      meaning: '抬起頭往高處或天空看。',
      contextTip: '想看天空的顏色，自然要「抬頭仰望天際」。',
    },
    {
      word: '清澈',
      radical: '氵',
      radicalHint: '兩個字都有「氵」（水字旁），原本形容水很乾淨透明，這裡借來形容天空明淨。',
      meaning: '非常清淨透明，沒有雜質。',
      contextTip: '晴朗沒有烏雲的日子，天空顯得乾淨明亮。',
    },
    {
      word: '塵埃',
      radical: '土',
      radicalHint: '「塵」和「埃」都有「土」字部，代表飄浮在空氣裡極細小的灰土微粒。',
      meaning: '飄在空中細小的灰塵微粒。',
      contextTip: '陽光進大氣層時會撞到空氣分子和微小灰塵。',
    },
    {
      word: '耗盡',
      radical: '耒',
      radicalHint: '「耗」指消耗、減少，「盡」指全部用完。',
      meaning: '完全消耗光，一點也不剩。',
      contextTip: '黃昏陽光路程很長，藍光在途中幾乎全部散掉不見了。',
    },
  ],
  connectors: [
    {
      phrase: '其實',
      type: 'contrast',
      tip: '轉折揭秘！看起來透明的陽光，「其實」是由七種色光組成的！',
    },
    {
      phrase: '相反',
      type: 'contrast',
      tip: '對比信號！紅光直直跨過障礙，「相反」藍光一撞就四散彈開。',
    },
    {
      phrase: '原來',
      type: 'cause',
      tip: '解謎信號！揭開黃昏晚霞變紅的真正原因。',
    },
  ],
  questions: [
    {
      id: 'w6-q1',
      order: 1,
      type: 'clue-mc',
      requireEvidenceTap: true,
      skill: 'retrieval',
      skillLabel: '找細節定位',
      prompt: '根據第 2 段，紅光和藍光的波長有甚麼分別？',
      keywordsToHighlight: ['紅光', '藍光', '波長', '分別'],
      evidenceParagraph: 2,
      evidenceSentenceId: 'w6-p2-s3',
      hintLevel1: '先圈「波長」，到第 2 段找找用「巨人」和「小精靈」作比喻那一句！',
      strategyTip: '作者用「巨人」比喻波長較長的紅光，「小精靈」比喻波長較短的藍光，一對照就不會選錯！',
      options: [
        '紅光的波長較短，藍光的波長較長',
        '紅光波長較長，藍光波長較短',
        '紅光和藍光的波長完全一樣長',
        '只有紫色光才有波長，紅光沒有波長',
      ],
      correctIndex: 1,
    },
    {
      id: 'w6-q2',
      order: 2,
      type: 'mc',
      skill: 'vocab',
      skillLabel: '部首＋科學概念',
      prompt: '第 3 段提到的「散射」現象，根據「散」字和文中說明，是指甚麼過程？',
      keywordsToHighlight: ['散射', '甚麼過程'],
      evidenceParagraph: 3,
      evidenceSentenceId: 'w6-p3-s3',
      hintLevel1: '看看「散射」前面幾個字怎樣描述藍光撞到空氣分子後的動作！',
      strategyTip: '說明文往往會在專門術語前面先寫出白話解釋：「被彈向四面八方，這種現象……稱為『散射』」，這是最穩的線索！',
      options: [
        '光線被空氣分子完全吸收消失不見',
        '光線撞到空氣分子後被彈向四面八方分散開去',
        '太陽光在雲層裡停止移動',
        '空氣分子自己發出藍色的光',
      ],
      correctIndex: 1,
    },
    {
      id: 'w6-q3',
      order: 3,
      type: 'mc',
      skill: 'mainIdea',
      skillLabel: '歸納段意',
      prompt: '第 2 段主要向讀者介紹甚麼知識？',
      keywordsToHighlight: ['第 2 段', '主要'],
      evidenceParagraph: 2,
      evidenceSentenceId: 'w6-p2-s1',
      hintLevel1: '先看第 2 段第一句（總起句），再看看整段圍繞太陽光的哪些特點。',
      strategyTip: '第 2 段開宗明義「要解開這個謎團，首先要認識太陽光的秘密」，接著說明七種色光及其波長差異。',
      options: [
        '大海為甚麼會映照出天空的顏色',
        '太陽光其實由七種顏色組成，且不同色光的波長有長短之分',
        '黃昏時為甚麼會出現晚霞',
        '空氣分子是由甚麼物質組成的',
      ],
      correctIndex: 1,
    },
    {
      id: 'w6-q4',
      order: 4,
      type: 'short-answer',
      skill: 'inference',
      skillLabel: '因果推論',
      prompt: '為甚麼到了黃昏傍晚時，我們看見的天空往往變成橙紅色，而不是藍色？請根據第 4 段解釋。',
      keywordsToHighlight: ['黃昏', '橙紅色', '為甚麼'],
      evidenceParagraph: 4,
      evidenceSentenceId: 'w6-p4-s3',
      hintLevel1: '到第 4 段找齊兩個步驟：① 傍晚陽光穿過大氣層的路程變長；② 藍光和紅橙光在半路上分別發生了甚麼？',
      strategyTip: '因果鏈條題要講清「環境條件（路程變長）」＋「藍光耗盡、紅橙光抵達眼睛」才算滿分！',
      formulaLabel: '科學因果公式：條件變化（大氣層路程變長）＋ 藍光與紅橙光的結果對比',
      sentenceTemplate: '因為傍晚時陽光穿過大氣層的路程___，藍光在半路幾乎___，只有波長較長的___能順利到達我們的眼睛。',
      builderBlocks: {
        conclusionChoices: [
          '變得長得多，藍光在半路上幾乎散射耗盡了',
          '變得非常短，所有光線來不及散射',
          '被雲朵完全遮擋，沒有陽光進入地球',
        ],
        evidenceChoices: [
          '只有穿透力強的紅光和橙光能抵達我們的眼睛，染紅晚霞',
          '只有綠光和紫光能停留在雲朵表面',
          '海水把夕陽的顏色反射上天空',
        ],
      },
      rubricPoints: [
        '指出傍晚陽光斜射，穿過大氣層的路程比白天長得多',
        '說明藍光在半路上幾乎散射耗盡，只有波長較長／穿透力強的紅光和橙光到達人眼',
      ],
      requiredKeywords: [
        ['長', '遠', '斜', '耗盡', '散射'],
        ['紅', '橙', '抵達', '到達', '眼睛', '晚霞'],
      ],
      modelAnswer:
        '因為黃昏時太陽靠近地平線，陽光穿過大氣層的路程比白天長得多，藍光在半路上幾乎散射耗盡，唯有波長較長、穿透力強的紅光和橙光能抵達我們的眼睛，使天空呈現橙紅色。',
    },
    {
      id: 'w6-q5',
      order: 5,
      type: 'mc',
      skill: 'connector',
      skillLabel: '寫作手法與比喻',
      prompt: '第 2 段把紅光比作「大步跨過去的巨人」，把藍光比作「活潑跳躍的小精靈」，這樣寫有甚麼好處？',
      keywordsToHighlight: ['巨人', '小精靈', '好處'],
      evidenceParagraph: 2,
      evidenceSentenceId: 'w6-p2-s3',
      hintLevel1: '想一想：「波長長、波長短」本來很抽象，讀完這兩個比喻後，你是不是馬上想像到它們走路和撞障礙的畫面？',
      strategyTip: '修辭作用題不能只答「生動形象」，必須結合該句內容：指出它「把看不見的光線波長長短具體化，讓讀者容易明白為何藍光更易撞到空氣散射」。',
      options: [
        '為了告訴讀者太陽裡住著很多童話精靈',
        '把抽象難懂的光線波長長短變得具體生動，使讀者容易想像紅光和藍光的分別',
        '因為作者忘記了科學上的正確名詞',
        '用來證明紅光的體積比地球還要大',
      ],
      correctIndex: 1,
    },
  ],
  storyCardReward: {
    title: '藍天與晚霞・光線實驗卡',
    summary: '白天藍光因波長短而散射滿天；傍晚陽光路程長，藍光散盡後只剩紅橙光染紅天邊！',
    takeaway: '遇到科學名詞（如「散射」）別慌張，往前讀一句一定藏著作者寫給你的白話解釋！',
  },
};
