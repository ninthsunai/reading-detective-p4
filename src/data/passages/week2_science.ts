import type { Passage } from '../../types/curriculum';

export const week2Science: Passage = {
  id: 'week-2-science',
  weekNumber: 2,
  genre: 'science',
  title: '會「隱身」的變色龍',
  subtitle: '變色龍換顏色，真係淨係為咗躲避天敵嗎？',
  readingMinutes: 4,
  difficulty: '入門',
  strategyFocus: {
    id: 'strategy-connectors',
    name: '連接詞雷達＋首尾句捉段意',
    badgeIcon: '⚡',
    intro: '讀科學說明文時，看見「然而、其實」要立刻提高警覺，因為科學新發現往往躲在轉折詞後面！',
  },
  predictionQuestion: {
    prompt: '憑你的生活常識猜一猜：變色龍除了為了隱藏自己，還會因為甚麼原因而變色？',
    options: [
      '因為心情開心、生氣，或者要調節身體溫度',
      '因為牠吃下不同顏色的葉子就會變成那種色',
      '因為牠每天睡醒都會隨機換一種新顏色',
    ],
  },
  paragraphs: [
    {
      index: 1,
      sentences: [
        {
          id: 'w2-p1-s1',
          text: '在熱帶樹林的枝葉間，住著一種十分奇妙的爬行動物——變色龍。',
          isTopicSentence: true,
        },
        {
          id: 'w2-p1-s2',
          text: '牠們的身體像披了一件魔法斗篷，能夠在短時間內變成綠色、黃色甚至深褐色。',
        },
        {
          id: 'w2-p1-s3',
          text: '因此，不少人稱牠們為大自然裡的「隱身魔術師」。',
        },
      ],
    },
    {
      index: 2,
      sentences: [
        {
          id: 'w2-p2-s1',
          text: '變色龍為甚麼能夠隨意改變膚色呢？秘密原來藏在牠們的皮膚裡。',
          isTopicSentence: true,
        },
        {
          id: 'w2-p2-s2',
          text: '科學家通過顯微鏡觀察，發現變色龍的皮膚深處排列著許多微小的晶體細胞。',
        },
        {
          id: 'w2-p2-s3',
          text: '當細胞之間的距離改變時，折射出來的光線顏色就會不同，就像三稜鏡把陽光拆成彩虹一樣。',
        },
      ],
    },
    {
      index: 3,
      sentences: [
        {
          id: 'w2-p3-s1',
          text: '許多人以為變色龍變色只是為了偽裝，好躲避老鷹或蛇類等天敵。',
        },
        {
          id: 'w2-p3-s2',
          text: '然而，研究人員經過長期觀察後發現，溝通心情和調節體溫才是更常見的原因！',
          isTopicSentence: true,
        },
        {
          id: 'w2-p3-s3',
          text: '例如，當變色龍感到憤怒或遇見對手時，皮膚會迅速變得鮮豔奪目，用來警告對方不要靠近。',
        },
        {
          id: 'w2-p3-s4',
          text: '相反，在平靜休息時，牠們的體色便會柔和許多。',
        },
      ],
    },
    {
      index: 4,
      sentences: [
        {
          id: 'w2-p4-s1',
          text: '此外，變色龍屬於冷血動物，需要靠外界的陽光來保持溫暖。',
          isTopicSentence: true,
        },
        {
          id: 'w2-p4-s2',
          text: '清晨氣溫較低時，牠們會把皮膚變成深色，因為深色能吸收更多太陽熱力；到了中午天氣炎熱時，牠們又會轉為淺色，好把多餘的陽光反射走。',
        },
        {
          id: 'w2-p4-s3',
          text: '原來小小變色龍的每一次變身，都蘊含著神奇的科學智慧呢！',
        },
      ],
    },
  ],
  vocab: [
    {
      word: '顯微鏡',
      radical: '目',
      radicalHint: '「顯」和「眼」有關，「鏡」是光學器具，合起來指放大微小東西來看的儀器。',
      meaning: '能夠把肉眼看不見的微小事物放大的科學儀器。',
      contextTip: '皮膚細胞太微小了，所以科學家要「通過顯微鏡觀察」。',
    },
    {
      word: '偽裝',
      radical: '亻',
      radicalHint: '假裝成周圍的環境或模樣，使敵人看不出來。',
      meaning: '把自己掩飾成跟周圍景物相似的樣子，避免被發現。',
      contextTip: '這裡提到大家原本以為變色只用來躲避老鷹和蛇類。',
    },
    {
      word: '鮮豔奪目',
      radical: '色',
      radicalHint: '「豔」指色彩豐富濃麗，「奪目」指非常吸引眼睛注意。',
      meaning: '顏色十分明亮耀眼，一眼就能吸引別人的目光。',
      contextTip: '憤怒時變色龍想警告對手，所以顏色會變得非常搶眼。',
    },
    {
      word: '蘊含',
      radical: '艹',
      radicalHint: '裡面包含著、收藏著某種道理或價值。',
      meaning: '在事物裡面包含著深層的意義或道理。',
      contextTip: '變色龍的每一次變色背後，都包含著科學原理。',
    },
  ],
  connectors: [
    {
      phrase: '因此',
      type: 'cause',
      tip: '因果詞：因為牠能快速變出多種顏色，所以獲得「隱身魔術師」的稱號。',
    },
    {
      phrase: '然而',
      type: 'contrast',
      tip: '轉折雷達！推翻「只是為了偽裝」的舊想法，帶出真正科學答案。',
    },
    {
      phrase: '此外',
      type: 'addition',
      tip: '遞進詞：表示前面講完心情溝通，這一段要再補充另一個新功能（調節體溫）。',
    },
  ],
  questions: [
    {
      id: 'w2-q1',
      order: 1,
      type: 'clue-mc',
      requireEvidenceTap: true,
      skill: 'retrieval',
      skillLabel: '找細節定位',
      prompt: '科學家發現變色龍能夠變色，主要是因為皮膚深處有甚麼結構？',
      keywordsToHighlight: ['科學家', '皮膚深處', '甚麼結構'],
      evidenceParagraph: 2,
      evidenceSentenceId: 'w2-p2-s2',
      hintLevel1: '先找講述「皮膚秘密」的那一段（第 2 段），看看顯微鏡下見到了甚麼。',
      strategyTip: '說明文事實題要先圈「皮膚深處」，就能準確找到「微小的晶體細胞」。',
      options: [
        '藏著會發光的小燈泡',
        '排列著許多微小的晶體細胞',
        '長出會吸水的細小絨毛',
        '塗滿了樹葉流出的綠色汁液',
      ],
      correctIndex: 1,
    },
    {
      id: 'w2-q2',
      order: 2,
      type: 'mc',
      skill: 'vocab',
      skillLabel: '猜詞與上文下理',
      prompt: '第 3 段中「然而」後面提到的例子，說明「鮮豔奪目」是形容變色龍的皮膚變得怎樣？',
      keywordsToHighlight: ['鮮豔奪目', '形容'],
      evidenceParagraph: 3,
      evidenceSentenceId: 'w2-p3-s3',
      hintLevel1: '讀讀前後句：牠要「警告對方不要靠近」，顏色當然要顯眼還是暗淡？',
      strategyTip: '利用上文下理推測：為了警告對手，顏色一定是非常明亮搶眼！',
      options: [
        '暗淡無光、幾乎看不見',
        '顏色非常明亮搶眼，吸引對方注意',
        '像枯葉一樣乾巴巴',
        '變成完全透明',
      ],
      correctIndex: 1,
    },
    {
      id: 'w2-q3',
      order: 3,
      type: 'mc',
      skill: 'connector',
      skillLabel: '捉連接詞因果',
      prompt: '第 3 段出現了轉折詞「然而」，作者用這個詞是想修正大家的哪一個誤解？',
      keywordsToHighlight: ['然而', '修正', '誤解'],
      evidenceParagraph: 3,
      evidenceSentenceId: 'w2-p3-s2',
      hintLevel1: '看看「然而」前面那句話說了甚麼，後面又揭曉了甚麼更常見的原因。',
      strategyTip: '「許多人以為……然而……」正是為了打破常見誤解：變色不單為了偽裝，更常是溝通心情和調節體溫。',
      options: [
        '誤以為變色龍不是爬行動物',
        '誤以為變色龍只有綠色一種顏色',
        '誤以為變色龍變色只是為了躲避天敵偽裝，其實更常是溝通心情和調節體溫',
        '誤以為變色龍在晚上才會變色',
      ],
      correctIndex: 2,
    },
    {
      id: 'w2-q4',
      order: 4,
      type: 'short-answer',
      skill: 'inference',
      skillLabel: '推論與說明分析',
      prompt: '為甚麼變色龍在清晨會變成深色，到了中午又會轉為淺色？',
      keywordsToHighlight: ['清晨', '深色', '中午', '淺色'],
      evidenceParagraph: 4,
      evidenceSentenceId: 'w2-p4-s2',
      hintLevel1: '到第 4 段找「清晨氣溫低」和「中午天氣熱」兩句，重點說明深色和淺色對陽光的分別作用。',
      strategyTip: '比較兩段時間的題目，記得要把「清晨深色（吸熱）」和「中午淺色（反光散熱）」兩邊都寫齊全！',
      formulaLabel: '說明文對比題公式：總目的（調節體溫）＋ 清晨做法與作用 ＋ 中午做法與作用',
      sentenceTemplate: '這是為了調節體溫：清晨氣溫低時變成深色可以___；中午天氣熱時轉成淺色則可以___。',
      builderBlocks: {
        conclusionChoices: [
          '吸收更多太陽的熱力保暖',
          '讓自己和樹幹融為一體',
          '警告其他動物不要搶地盤',
        ],
        evidenceChoices: [
          '把多餘的陽光反射走，以免體溫過高',
          '吸收更多月亮的光線',
          '讓獵物以為自己是一朵雲',
        ],
      },
      rubricPoints: [
        '點出是為了調節體溫／適應早晚溫度變化',
        '說明清晨變深色是為了吸收更多太陽熱力',
        '說明中午轉淺色是為了反射多餘陽光',
      ],
      requiredKeywords: [
        ['吸', '熱'],
        ['反', '射', '光'],
      ],
      modelAnswer:
        '這是為了調節體溫。清晨氣溫較低時，變色龍變成深色可以吸收更多太陽熱力；到了中午天氣炎熱時，轉為淺色可以把多餘的陽光反射走。',
    },
    {
      id: 'w2-q5',
      order: 5,
      type: 'mc',
      skill: 'mainIdea',
      skillLabel: '歸納全文主旨',
      prompt: '這篇文章主要向我們介紹了關於變色龍的哪兩大科學知識？',
      keywordsToHighlight: ['主要', '哪兩大'],
      evidenceParagraph: 2,
      evidenceSentenceId: 'w2-p2-s1',
      hintLevel1: '分別看第 2 段的開頭句，以及第 3、4 段的內容重點。',
      strategyTip: '綜合第 2 段「變色原理（晶體細胞）」與第 3–4 段「變色原因（偽裝、表達心情與調節體溫）」，即可選出最全面的選項。',
      options: [
        '變色龍愛吃甚麼昆蟲，以及怎樣爬樹',
        '變色龍變色的皮膚原理，以及牠變色的多種真實原因',
        '怎樣在家裡飼養變色龍作寵物',
        '熱帶雨林裡還有哪些動物會隱身',
      ],
      correctIndex: 1,
    },
  ],
  storyCardReward: {
    title: '變色龍・科學密碼卡',
    summary: '變色龍靠皮膚裡的晶體細胞折射不同光線，不僅用來偽裝，更用來表達情緒與調節體溫！',
    takeaway: '連接詞雷達：「然而」後面藏著打破迷思的新發現，「此外」代表要加多一個新重點！',
  },
};
