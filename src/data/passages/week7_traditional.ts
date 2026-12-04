import type { Passage } from '../../types/curriculum';

export const week7Traditional: Passage = {
  id: 'week-7-traditional',
  weekNumber: 7,
  genre: 'traditional',
  title: '曹沖稱象',
  subtitle: '無咁大把秤，七歲嘅曹沖點樣用小石頭稱出大象幾重？',
  readingMinutes: 5,
  difficulty: '進階',
  strategyFocus: {
    id: 'strategy-5w1h',
    name: '事件步驟重整＋比較評估',
    badgeIcon: '🧩',
    intro: '遇到「怎樣做／步驟次序」的文章，把每一個步驟標上①②③，並比較不同人物的方法為甚麼高明！',
  },
  predictionQuestion: {
    prompt: '沒有電子地磅的古代，如果一頭大象站在岸邊，你猜有甚麼方法能算出牠有多重？',
    options: [
      '用一艘船和石頭做「重量替換」測試',
      '請一百位大力士一起把大象抬起來秤',
      '拿捲尺量一量象鼻子的長度就夠了',
    ],
  },
  paragraphs: [
    {
      index: 1,
      sentences: [
        {
          id: 'w7-p1-s1',
          text: '三國時期，孫權派人送給曹操一頭龐大的白象。',
          isTopicSentence: true,
        },
        {
          id: 'w7-p1-s2',
          text: '曹操十分高興，帶著官員和兒子曹沖一起去觀看。',
        },
        {
          id: 'w7-p1-s3',
          text: '大象又高又壯，身體像一堵厚實的牆，四條腿粗得像大柱子，大家看著都好奇：這頭大象究竟有多重呢？',
        },
      ],
    },
    {
      index: 2,
      sentences: [
        {
          id: 'w7-p2-s1',
          text: '曹操問左右大臣誰有辦法稱出大象的重量，官員們立刻七嘴八舌地討論起來。',
        },
        {
          id: 'w7-p2-s2',
          text: '有人提議砍一棵大樹做一桿特大號的秤，卻立刻被別人反駁：「就算造出這麼大的秤，誰又有力氣抬得起呢？」',
        },
        {
          id: 'w7-p2-s3',
          text: '另一個人竟建議把大象宰了，切成一塊塊分開稱；曹操聽了連連搖頭，心想為了知道重量就傷害大象，太殘忍了。',
          isTopicSentence: true,
        },
      ],
    },
    {
      index: 3,
      sentences: [
        {
          id: 'w7-p3-s1',
          text: '就在大人們一籌莫展的時候，年僅七歲的曹沖走上前說：「爸爸，我有一個好辦法！」',
          isTopicSentence: true,
        },
        {
          id: 'w7-p3-s2',
          text: '他指著河邊的木船解釋：「先把大象趕到一艘大船上，看看船身下沉多少，就在船舷貼近水面的位置刻下一道記號。」',
        },
        {
          id: 'w7-p3-s3',
          text: '「然後把大象趕上岸，往空船裡一塊塊裝進石頭，直到船身再次沉到剛才那道記號為止。」',
        },
        {
          id: 'w7-p3-s4',
          text: '「最後，只要分批稱出船上全部石頭的重量加起來，就知道大象有多重了！」',
        },
      ],
    },
    {
      index: 4,
      sentences: [
        {
          id: 'w7-p4-s1',
          text: '曹操聽罷眼前一亮，立刻命人照著曹沖的方法試一試，果然輕鬆算出了大象準確的體重。',
          isTopicSentence: true,
        },
        {
          id: 'w7-p4-s2',
          text: '曹沖利用大船當作天然的「水秤」，用可以拆分的石頭代替笨重的大象，令在場的官員全都佩服不已。',
        },
      ],
    },
  ],
  vocab: [
    {
      word: '龐大',
      radical: '广',
      radicalHint: '「龐」有「广」及「龍」，形容像巨龍或大屋一樣體積巨大。',
      meaning: '形容體積、數量或規模非常巨大。',
      contextTip: '大象身體像一堵牆、腿像大柱子，正是體型非常巨大。',
    },
    {
      word: '反駁',
      radical: '又',
      radicalHint: '「駁」有「馬」字旁，指說出理由去否定別人的意見。',
      meaning: '提出相反的理由來否定別人的觀點。',
      contextTip: '有人提議做特大號秤，馬上被別人指出抬不動而否定了。',
    },
    {
      word: '一籌莫展',
      radical: '竹',
      radicalHint: '「籌」在古代是算數或想計策的工具，「莫展」就是展不開，比喻想不出任何辦法。',
      meaning: '形容一點計策也想不出來，十分焦急為難。',
      contextTip: '官員們提出的兩個方法都行不通，大家都沒辦法了。',
    },
    {
      word: '船舷',
      radical: '舟',
      radicalHint: '「船」和「舷」左邊都是「舟」（船字部），指大船左右兩側的船邊。',
      meaning: '船隻兩邊靠水面的側邊牆板。',
      contextTip: '大象上船後船會往下沉，所以在貼近水面的船邊刻記號。',
    },
  ],
  connectors: [
    {
      phrase: '然後',
      type: 'sequence',
      tip: '步驟二信號！大象上船刻好記號後，「然後」進入把大象趕下船、裝石頭的步驟。',
    },
    {
      phrase: '最後',
      type: 'sequence',
      tip: '步驟三信號！收尾動作——把石頭分批稱重並相加。',
    },
    {
      phrase: '果然',
      type: 'cause',
      tip: '驗證信號！表示曹沖的聰明方法真的行得通，和預想一樣成功稱出體重。',
    },
  ],
  questions: [
    {
      id: 'w7-q1',
      order: 1,
      type: 'clue-mc',
      requireEvidenceTap: true,
      skill: 'retrieval',
      skillLabel: '找細節與比較',
      prompt: '在曹沖發言之前，官員們一共提出了哪兩種行不通的辦法？',
      keywordsToHighlight: ['官員們', '哪兩種', '行不通'],
      evidenceParagraph: 2,
      evidenceSentenceId: 'w7-p2-s2',
      hintLevel1: '回到第 2 段，看「有人提議……」和「另一個人竟建議……」兩句。',
      strategyTip: '第 2 段「有人提議……另一個人竟建議……」清楚列出兩個不可行的方案（造大秤抬不動、宰象太殘忍）。',
      options: [
        '請一百人把大象抬起來，或讓大象自己站上木橋',
        '砍樹造特大號秤（沒人抬得動），或把大象宰了分塊稱（太殘忍）',
        '用木船裝沙子，或直接猜測大象的重量',
        '把大象趕進湖裡游泳，或只稱大象的一條腿',
      ],
      correctIndex: 1,
    },
    {
      id: 'w7-q2',
      order: 2,
      type: 'mc',
      skill: 'vocab',
      skillLabel: '部首與詞義推敲',
      prompt: '第 3 段說在「船舷」刻下一道記號，觀察「船舷」兩字的部首和句子上下文，它是指船的哪個部位？',
      keywordsToHighlight: ['船舷', '部首', '哪個部位'],
      evidenceParagraph: 3,
      evidenceSentenceId: 'w7-p3-s2',
      hintLevel1: '留意「舷」也是「舟」部，而且句子提示了「貼近水面的位置」。',
      strategyTip: '「舟」部指與船有關，加上「貼近水面刻記號」的線索，就知道是指船身兩側的邊緣。',
      options: [
        '船頭掛著帆布的高桅杆',
        '船身兩側貼近水面的邊緣',
        '船艙最底下放貨物的地方',
        '岸邊用來綁住船繩的木樁',
      ],
      correctIndex: 1,
    },
    {
      id: 'w7-q3',
      order: 3,
      type: 'mc',
      skill: 'mainIdea',
      skillLabel: '事件步驟重整',
      prompt: '按照曹沖稱象的正確先後次序，以下哪個排列完全正確？\n① 往船裡裝石頭至水線記號 ② 趕大象上船並刻下水線記號 ③ 分批稱石頭相加 ④ 把大象趕上岸',
      keywordsToHighlight: ['先後次序', '排列'],
      evidenceParagraph: 3,
      evidenceSentenceId: 'w7-p3-s3',
      hintLevel1: '留意第 3 段裡的順序詞：「先把……」、「然後把大象趕上岸，往空船裡……」、「最後……」。',
      strategyTip: '做步驟重整題一定要用時間順序詞（「先、然後、最後」）排隊：② 趕象上船刻線 ➜ ④ 趕象上岸 ➜ ① 裝石到記號 ➜ ③ 稱石相加！',
      options: [
        '② → ① → ④ → ③',
        '② → ④ → ① → ③',
        '④ → ② → ① → ③',
        '① → ② → ④ → ③',
      ],
      correctIndex: 1,
    },
    {
      id: 'w7-q4',
      order: 4,
      type: 'short-answer',
      skill: 'inference',
      skillLabel: '比較評估分析',
      prompt: '比較官員們和曹沖的想法，為甚麼曹沖的方法既能解決難題又比官員們更聰明？',
      keywordsToHighlight: ['比較', '官員們', '曹沖', '更聰明'],
      evidenceParagraph: 4,
      evidenceSentenceId: 'w7-p4-s2',
      hintLevel1: '用「比較角度」回答：官員想的方法有甚麼缺點（抬不動／傷害大象），曹沖又巧妙用了甚麼「以輕代重」的原理？',
      strategyTip: '比較題要兩邊都寫到！交代官員的限制（造大秤抬不動、宰象太殘忍），再指出曹沖用大船水線和「化整為零」的小石頭替代大象，既安全又準確。',
      formulaLabel: '比較評估公式：官員方法的缺點 ＋ 曹沖方法巧妙之處（大船水線＋石頭化整為零）',
      sentenceTemplate: '官員們想造大秤卻抬不動，宰象又太殘忍；而曹沖巧妙地___，用可以分批稱量的___代替大象，既不傷害大象又準確。',
      builderBlocks: {
        conclusionChoices: [
          '利用大船下沉的水線記號當作「水秤」',
          '訓練大象自己走進市集的大磅秤',
          '叫十個官員輪流猜一個數字',
        ],
        evidenceChoices: [
          '小石頭代替笨重的大象，化整為零分批稱重，既安全不傷象又準確',
          '木頭雕像代替大象放在岸邊欣賞',
          '大水缸把整頭大象裝起來看水位',
        ],
      },
      rubricPoints: [
        '點出官員的方法行不通或太殘忍（造秤抬不動／宰殺傷害大象）',
        '說明曹沖利用船隻下沉的水線作替換，用可分批稱量的小石頭代替大象（化整為零、不傷害大象）',
      ],
      requiredKeywords: [
        ['石頭', '水線', '船', '記號', '代替', '分批', '水秤'],
        ['不傷害', '殘忍', '抬不動', '安全', '準確', '化整為零', '輕'],
      ],
      modelAnswer:
        '因為官員想造大秤卻無人抬得動，宰象分稱又太殘忍；而曹沖巧妙利用大船下沉的水線記號，用可以分批稱重的小石頭代替笨重的大象，既不傷害大象，又能準確算出體重。',
    },
    {
      id: 'w7-q5',
      order: 5,
      type: 'mc',
      skill: 'theme',
      skillLabel: '領悟主旨',
      prompt: '從七歲曹沖成功稱象的故事中，我們學到面對看似不可能的大難題時，應該怎樣思考？',
      keywordsToHighlight: ['學到', '面對大難題'],
      evidenceParagraph: 4,
      evidenceSentenceId: 'w7-p4-s2',
      hintLevel1: '想想曹沖把「一大頭象」變成「一堆小石頭」，這是甚麼解難思維？',
      strategyTip: '「化大為小、等量替換、善用身邊資源（水與船）」正是這則歷史故事流傳千年的思維精華！',
      options: [
        '遇見大難題只能靠力氣硬拼',
        '年紀小的人一定比大人懂得更多知識',
        '懂得觀察身邊事物，學會「化整為零」或用替代方法靈活解難',
        '所有動物的重量都要用船才能稱出來',
      ],
      correctIndex: 2,
    },
  ],
  storyCardReward: {
    title: '曹沖稱象・等量替換卡',
    summary: '遇到無法直接處理的龐然大物時，善用「等量替換」與「化整為零」，小石頭也能稱出大象重！',
    takeaway: '見到步驟流程題，立刻拿筆畫出「先 ➜ 然後 ➜ 最後」的箭頭順序圖！',
  },
};
