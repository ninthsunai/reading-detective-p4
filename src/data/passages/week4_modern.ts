import type { Passage } from '../../types/curriculum';

export const week4Modern: Passage = {
  id: 'week-4-modern',
  weekNumber: 4,
  genre: 'modern',
  title: '屋邨裡的「漂書箱」',
  subtitle: '一個小小嘅木櫃，點樣連起整條屋邨嘅鄰舍人情？',
  readingMinutes: 4,
  difficulty: '小四標準',
  strategyFocus: {
    id: 'strategy-scanner',
    name: '先審題圈關鍵字＋同義詞變裝術',
    badgeIcon: '🔍',
    intro: '現代生活文章細節多，題目常把原文的詞語換成意思相近的「同義詞」考你，先圈關鍵字再核對就不怕中伏！',
  },
  predictionQuestion: {
    prompt: '你見過公園或商場裡的「漂書箱」嗎？你猜「漂書」兩個字是甚麼意思？',
    options: [
      '把看完的書免費放進箱裡，讓下一個喜歡的人拿去看並傳下去',
      '把書本放進水池裡讓它漂浮起來',
      '專門售賣特價舊書的自動販賣機',
    ],
  },
  paragraphs: [
    {
      index: 1,
      sentences: [
        {
          id: 'w4-p1-s1',
          text: '最近，我住的屋邨公園涼亭旁，多了一個湖水綠色的木製小書櫃，牌子上寫著「社區漂書箱」五個大字。',
          isTopicSentence: true,
        },
        {
          id: 'w4-p1-s2',
          text: '這個小書櫃沒有門鎖，也沒人看管，只要你喜歡裡面的書，就可以免費借回家看；看完後再放回來，或者放進自己想分享的好書。',
        },
      ],
    },
    {
      index: 2,
      sentences: [
        {
          id: 'w4-p2-s1',
          text: '剛開始時，我心裡有點擔心：沒有職員看管，書本會不會很快被拿光，甚至被人弄破呢？',
        },
        {
          id: 'w4-p2-s2',
          text: '不過，兩個星期過去了，書櫃裡的書不但沒有減少，反而越來越豐富！',
          isTopicSentence: true,
        },
        {
          id: 'w4-p2-s3',
          text: '原來，街坊們都非常愛惜這些漂流的書本，大家總會小心翻閱，還有人偷偷用牛皮紙為舊書包上新書皮。',
        },
      ],
    },
    {
      index: 3,
      sentences: [
        {
          id: 'w4-p3-s1',
          text: '上個星期六清晨，我和媽媽帶了三本我最喜愛的偵探故事書，準備放進漂書箱。',
        },
        {
          id: 'w4-p3-s2',
          text: '我們碰巧遇見住在同座的陳婆婆，她手裡拿著一本園藝雜誌，正仔細地放進櫃子下層。',
        },
        {
          id: 'w4-p3-s3',
          text: '陳婆婆笑咪咪地說，孫兒在外國讀書，平時少人陪她聊天，自從有了這個漂書箱，她常在涼亭遇見愛看書的街坊，大家一起交換心得，日子變得熱鬧多了。',
        },
      ],
    },
    {
      index: 4,
      sentences: [
        {
          id: 'w4-p4-s1',
          text: '我選了一本別人放下的太空百科圖鑑，打開扉頁時，驚喜地發現裡面夾著一張手繪書籤，上面寫著：「願這本書帶你去到遙遠的星海！」',
        },
        {
          id: 'w4-p4-s2',
          text: '那一刻，我的心窩暖烘烘的。',
        },
        {
          id: 'w4-p4-s3',
          text: '原來，漂書箱傳遞的不僅是一本本舊書，更是一份份陌生鄰居之間無聲的信任與溫暖。',
          isTopicSentence: true,
        },
      ],
    },
  ],
  vocab: [
    {
      word: '愛惜',
      radical: '心',
      radicalHint: '「愛」和「惜」都與心意有關，表示因為珍視而不隨便弄壞。',
      meaning: '珍惜愛護，不隨便損壞或浪費。',
      contextTip: '街坊們不但小心翻閱，還替舊書包新書皮，正是十分愛惜的表現。',
    },
    {
      word: '碰巧',
      radical: '石',
      radicalHint: '「碰」指遇到，「巧」指湊巧，表示沒有事先約好卻剛好遇見。',
      meaning: '剛好、湊巧遇上，出乎意料但很巧合。',
      contextTip: '作者跟媽媽放書時沒有約好陳婆婆，卻剛好在現場見到她。',
    },
    {
      word: '心得',
      radical: '心',
      radicalHint: '讀書或實踐後在「心」裡「得」到的體會和收穫。',
      meaning: '閱讀或做事後獲得的體會與認識。',
      contextTip: '愛看書的街坊聚在一起聊看過的書，分享彼此的感受。',
    },
    {
      word: '扉頁',
      radical: '戶',
      radicalHint: '指打開書本封面後最前面那一頁（通常較空白，常寫題字或放書籤）。',
      meaning: '書本封面翻開後的第一頁。',
      contextTip: '作者一翻開百科圖鑑最前面，就看到夾著一張手繪書籤。',
    },
  ],
  connectors: [
    {
      phrase: '不過',
      type: 'contrast',
      tip: '轉折雷達！作者本來「擔心書被拿光」，「不過」後面出現完全相反的好結果！',
    },
    {
      phrase: '不僅',
      type: 'addition',
      tip: '遞進信號：「不僅……更……」前面講書本，後面才是作者最想點出的主題！',
    },
  ],
  questions: [
    {
      id: 'w4-q1',
      order: 1,
      type: 'clue-mc',
      requireEvidenceTap: true,
      skill: 'retrieval',
      skillLabel: '找細節定位',
      prompt: '屋邨裡的「社區漂書箱」設立在哪個具體位置？',
      keywordsToHighlight: ['漂書箱', '哪個位置'],
      evidenceParagraph: 1,
      evidenceSentenceId: 'w4-p1-s1',
      hintLevel1: '剛開頭第 1 段通常會先交代地點（六何法的「何地」），快找找第 1 句！',
      strategyTip: '地點類事實題多藏在開篇第 1 段，定位「湖水綠色的木製小書櫃」前面就能看見「屋邨公園涼亭旁」。',
      options: [
        '屋邨商場二樓的便利店門口',
        '屋邨公園的涼亭旁',
        '屋邨小學的圖書館裡面',
        '陳婆婆居住的大廈電梯大堂',
      ],
      correctIndex: 1,
    },
    {
      id: 'w4-q2',
      order: 2,
      type: 'mc',
      skill: 'vocab',
      skillLabel: '同義詞變裝',
      prompt: '第 2 段作者原本「擔心」書本會被人拿光或弄破，但兩星期後結果令她非常驚喜。這裡作者起初的心情最接近哪個詞語？',
      keywordsToHighlight: ['擔心', '起初的心情'],
      evidenceParagraph: 2,
      evidenceSentenceId: 'w4-p2-s1',
      hintLevel1: '想想還未看到好結果前，怕書不見或破損的那種不安感覺。',
      strategyTip: '「擔心」在選項中變裝成了同義詞「憂慮不安」，讀懂語氣就能秒選！',
      options: ['興高采烈', '憂慮不安', '毫不在乎', '驕傲自滿'],
      correctIndex: 1,
    },
    {
      id: 'w4-q3',
      order: 3,
      type: 'mc',
      skill: 'mainIdea',
      skillLabel: '歸納段意',
      prompt: '為甚麼作者第 2 段說漂書箱裡的書「不但沒有減少，反而越來越豐富」？以下哪項證據在文中出現過？',
      keywordsToHighlight: ['沒有減少', '越來越豐富', '證據'],
      evidenceParagraph: 2,
      evidenceSentenceId: 'w4-p2-s3',
      hintLevel1: '緊接著看第 2 段最後一句「原來……」後面說了甚麼！',
      strategyTip: '記住：「原來」常常用來揭開前面反常現象的真相。街坊小心翻閱，還偷偷包新書皮，書自然越來越多又整潔。',
      options: [
        '因為公園管理員每天都會買新書放進去',
        '因為街坊們都愛惜書本、小心翻閱，還主動包新書皮和分享好書',
        '因為漂書箱規定一次只能借閱五分鐘',
        '因為沒有人願意走過去借書看',
      ],
      correctIndex: 1,
    },
    {
      id: 'w4-q4',
      order: 4,
      type: 'short-answer',
      skill: 'inference',
      skillLabel: '推論與情感變化',
      prompt: '為甚麼陳婆婆會覺得有了漂書箱之後，「日子變得熱鬧多了」？請根據第 3 段內容回答。',
      keywordsToHighlight: ['陳婆婆', '為甚麼', '日子變得熱鬧'],
      evidenceParagraph: 3,
      evidenceSentenceId: 'w4-p3-s3',
      hintLevel1: '到第 3 段找陳婆婆的自述：留意她「以前」的情況，和有了漂書箱「之後」的改變。',
      strategyTip: '遇到解釋感受變化的題目，把「從前孤單（孫兒在外國少人陪）」和「現在改變（常遇街坊交流心得）」對照寫出來最穩陣！',
      formulaLabel: '原因對比公式：原本處境（少人陪伴）＋ 漂書箱帶來的改變（結識街坊交換心得）',
      sentenceTemplate: '因為陳婆婆的孫兒在外國讀書，她平時___；有了漂書箱後，她經常在涼亭___，所以生活變得熱鬧。',
      builderBlocks: {
        conclusionChoices: [
          '少人陪伴聊天，比較孤單',
          '天天要去遠方買新雜誌',
          '不喜歡和屋邨裡的鄰居說話',
        ],
        evidenceChoices: [
          '遇見愛看書的街坊，大家一起交換閱讀心得和聊天',
          '幫公園管理員打掃涼亭的落葉',
          '把所有雜誌全部鎖進家裡的書櫃',
        ],
      },
      rubricPoints: [
        '提到她的孫兒在外國讀書，平時少人陪伴聊天',
        '提到現在常在涼亭遇見愛看書的街坊，一起交換心得',
      ],
      requiredKeywords: [
        ['孫', '外國', '少人', '陪', '聊'],
        ['街坊', '鄰居', '遇見', '交換', '心得', '分享'],
      ],
      modelAnswer:
        '因為陳婆婆的孫兒在外國讀書，平時少人陪她聊天；自從有了漂書箱，她常在涼亭遇見愛看書的街坊，大家一起聊天和交換閱讀心得，所以覺得日子變得熱鬧多了。',
    },
    {
      id: 'w4-q5',
      order: 5,
      type: 'mc',
      skill: 'theme',
      skillLabel: '領悟主旨',
      prompt: '作者在第 4 段最後一句想表達這篇文章的甚麼中心思想？',
      keywordsToHighlight: ['第 4 段最後一句', '中心思想'],
      evidenceParagraph: 4,
      evidenceSentenceId: 'w4-p4-s3',
      hintLevel1: '用「連接詞雷達」盯緊第 4 段最後一句裡的「不僅……更……」！',
      strategyTip: '「不僅……更……」把焦點從「舊書」推向「人情味（信任與溫暖）」，這正是整篇現代散文的主旨！',
      options: [
        '鼓勵大家多製作手繪書籤拿去賣錢',
        '讚揚屋邨公園裡的風景非常優美',
        '指出漂書箱傳遞的不只是書本，更是鄰里之間的信任與溫暖人情',
        '提醒大家看太空百科圖鑑可以學到很多知識',
      ],
      correctIndex: 2,
    },
  ],
  storyCardReward: {
    title: '屋邨漂書箱・鄰里暖心卡',
    summary: '一張小小的手繪書籤、一次免費分享的漂書，就能把原本陌生的鄰居變成互相信任的朋友。',
    takeaway: '現代散文破案法：「不僅……更……」的後半句，十居其九就是全篇主旨所在！',
  },
};
