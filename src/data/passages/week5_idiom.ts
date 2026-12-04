import type { Passage } from '../../types/curriculum';

export const week5Idiom: Passage = {
  id: 'week-5-idiom',
  weekNumber: 5,
  genre: 'idiom',
  title: '守株待兔',
  subtitle: '農夫放低鋤頭日日坐喺樹樁旁邊，最後田地變成點？',
  readingMinutes: 4,
  difficulty: '小四標準',
  strategyFocus: {
    id: 'strategy-mainidea',
    name: '因果連接詞＋領悟道理主旨',
    badgeIcon: '🎯',
    intro: '追蹤「忽然、從此、結果」帶出的故事變化，並從最末一段總結成語背後的真正道理！',
  },
  predictionQuestion: {
    prompt: '如果你靠運氣在樹下撿到一隻撞昏的小動物，你覺得每天坐在同一棵樹下等待，會再撿到嗎？',
    options: [
      '每天都會準時再有一隻撞過來',
      '幾乎不會再發生，因為那只是偶然的巧合',
      '把樹樁擦乾淨就會吸引更多兔子來',
    ],
  },
  paragraphs: [
    {
      index: 1,
      sentences: [
        {
          id: 'w5-p1-s1',
          text: '古時候，宋國有一個勤勞的農夫，每天太陽剛升起，他便扛著鋤頭到田裡翻土播種。',
          isTopicSentence: true,
        },
        {
          id: 'w5-p1-s2',
          text: '雖然農活很辛苦，只要細心照料莊稼，到了秋天總能收穫滿滿的糧食。',
        },
        {
          id: 'w5-p1-s3',
          text: '在他的田邊，剛好豎立著一個又粗又硬的老樹樁。',
        },
      ],
    },
    {
      index: 2,
      sentences: [
        {
          id: 'w5-p2-s1',
          text: '有一年春天的下午，農夫正在田裡除草，忽然聽見草叢傳來急促的腳步聲。',
        },
        {
          id: 'w5-p2-s2',
          text: '只見一隻受了驚嚇的野兔拼命往前狂奔，也許跑得太快，竟然一頭撞在田邊那塊硬邦邦的樹樁上！',
        },
        {
          id: 'w5-p2-s3',
          text: '可憐的野兔當場暈倒斷氣，農夫不費吹灰之力就白白撿到了一隻肥美的兔子。',
          isTopicSentence: true,
        },
      ],
    },
    {
      index: 3,
      sentences: [
        {
          id: 'w5-p3-s1',
          text: '那天晚上，農夫美美地吃了一頓燉兔肉，心裡盤算著：「種田既要日曬雨淋，又要等好幾個月才收成，哪有在樹旁撿兔子輕鬆呢！」',
        },
        {
          id: 'w5-p3-s2',
          text: '從此，農夫把鋤頭丟在牆角，天天一大早便坐在樹樁旁邊，目不轉睛地盯著草叢，盼望再有一隻兔子撞上來。',
          isTopicSentence: true,
        },
      ],
    },
    {
      index: 4,
      sentences: [
        {
          id: 'w5-p4-s1',
          text: '然而，一天過去了，一個月過去了，樹樁旁邊連半根兔毛也沒有出現。',
        },
        {
          id: 'w5-p4-s2',
          text: '結果，他的農田因為無人耕種而長滿雜草，莊稼全都枯死了，村裡的人知道後都嘲笑他愚蠢。',
          isTopicSentence: true,
        },
      ],
    },
    {
      index: 5,
      sentences: [
        {
          id: 'w5-p5-s1',
          text: '這個成語告訴我們：絕不能把偶然的幸運當成必然，只有靠雙手勤勞付出，才能獲得真正的收穫。',
          isTopicSentence: true,
        },
      ],
    },
  ],
  vocab: [
    {
      word: '莊稼',
      radical: '艹',
      radicalHint: '「莊」上面有「艹」（草字頭），「稼」左邊有「禾」，都與農田種植的植物有關。',
      meaning: '農田裡種植的各種農作物（如稻米、麥子等）。',
      contextTip: '農夫只要照料好農作物，秋天就會有糧食收穫。',
    },
    {
      word: '不費吹灰之力',
      radical: '火',
      radicalHint: '連吹一口氣去吹走灰塵的力氣都不用花，比喻輕鬆得毫無難度。',
      meaning: '形容做某件事非常容易，不需要花費氣力。',
      contextTip: '兔子自己撞死在樹樁上，農夫不用打獵就撿到了。',
    },
    {
      word: '目不轉睛',
      radical: '目',
      radicalHint: '「目」和「睛」都與眼睛有關，指眼珠一動也不動地專心盯著看。',
      meaning: '眼睛一眨不眨地緊緊盯著看，形容十分專注或期待。',
      contextTip: '農夫心急等第二隻兔子，所以連眼睛也不轉地盯著草叢。',
    },
    {
      word: '偶然',
      radical: '亻',
      radicalHint: '表示出乎意料、不是必然天天發生的事情。',
      meaning: '意想不到、不是經常發生的巧合。',
      contextTip: '兔子撞樹只是罕見巧合，並不是每天都會出現的常事。',
    },
  ],
  connectors: [
    {
      phrase: '忽然',
      type: 'sequence',
      tip: '表示平靜的日子出現突發事件（野兔衝出來撞樹）。',
    },
    {
      phrase: '從此',
      type: 'sequence',
      tip: '表示農夫的態度和行為從這件事之後徹底改變，放下鋤頭不再工作。',
    },
    {
      phrase: '然而',
      type: 'contrast',
      tip: '轉折雷達！農夫日日苦等，「然而」後面告訴你希望完全落空。',
    },
    {
      phrase: '結果',
      type: 'cause',
      tip: '因果信號！指出停止耕種帶來的惡劣後果：田地荒廢，莊稼枯死。',
    },
  ],
  questions: [
    {
      id: 'w5-q1',
      order: 1,
      type: 'clue-mc',
      requireEvidenceTap: true,
      skill: 'retrieval',
      skillLabel: '找細節定位',
      prompt: '野兔是在甚麼情況下撞死在樹樁上的？',
      keywordsToHighlight: ['野兔', '甚麼情況', '撞死'],
      evidenceParagraph: 2,
      evidenceSentenceId: 'w5-p2-s2',
      hintLevel1: '回到第 2 段找找描寫野兔「狂奔」的那一句。',
      strategyTip: '審題抓住「甚麼情況」，直接看第 2 段第 2 句：受了驚嚇拼命狂奔、跑得太快而撞上樹樁。',
      options: [
        '農夫設下陷阱把野兔趕進樹洞',
        '野兔受了驚嚇拼命狂奔，跑得太快一頭撞上硬樹樁',
        '野兔想吃樹樁旁的青草時不小心跌倒',
        '冬天太冷，野兔在樹旁凍暈了',
      ],
      correctIndex: 1,
    },
    {
      id: 'w5-q2',
      order: 2,
      type: 'mc',
      skill: 'vocab',
      skillLabel: '猜詞與上文下理',
      prompt: '第 2 段寫農夫「不費吹灰之力」就撿到兔子，這個成語在文中的意思是甚麼？',
      keywordsToHighlight: ['不費吹灰之力', '意思'],
      evidenceParagraph: 2,
      evidenceSentenceId: 'w5-p2-s3',
      hintLevel1: '看看農夫有沒有去追捕或設陷阱？他只是剛好看到兔子撞倒在地而已。',
      strategyTip: '吹走灰塵幾乎不用力氣，所以「不費吹灰之力」形容事情輕而易舉、不花半點工夫就做到。',
      options: [
        '要先把樹樁上的灰塵吹乾淨才去撿',
        '花費了整天體力才抓到兔子',
        '沒有花半點氣力、輕輕鬆鬆就得到',
        '必須生火燒烤才吃得到兔肉',
      ],
      correctIndex: 2,
    },
    {
      id: 'w5-q3',
      order: 3,
      type: 'mc',
      skill: 'connector',
      skillLabel: '捉連接詞因果',
      prompt: '第 4 段「然而，一天過去了……」和「結果，他的農田……」兩句，說明農夫改變做法後出現了甚麼轉變？',
      keywordsToHighlight: ['然而', '結果', '轉變'],
      evidenceParagraph: 4,
      evidenceSentenceId: 'w5-p4-s2',
      hintLevel1: '讀第 4 段的兩句：第一句講「等兔子」的結果，第二句講「農田」的下場。',
      strategyTip: '「然而」打破他的幻想，「結果」交代失去耕作後的真實代價——不但等不到兔子，農田也荒廢枯死。',
      options: [
        '農田長出更茂盛的莊稼，還來了更多兔子',
        '既沒有再等到兔子，原本的農田也荒廢枯死，惹來村民嘲笑',
        '村民佩服他的耐性，紛紛學他坐在樹旁',
        '樹樁越長越高，變成了大森林',
      ],
      correctIndex: 1,
    },
    {
      id: 'w5-q4',
      order: 4,
      type: 'short-answer',
      skill: 'inference',
      skillLabel: '推論與人物變化',
      prompt: '農夫一開始十分勤勞，後來為甚麼會把鋤頭丟在牆角、不再耕田？請結合他的心理想法說明。',
      keywordsToHighlight: ['勤勞', '為甚麼', '不再耕田', '心理想法'],
      evidenceParagraph: 3,
      evidenceSentenceId: 'w5-p3-s1',
      hintLevel1: '回到第 3 段看看農夫吃完燉兔肉後，心裡怎麼盤算種田和撿兔子的分別！',
      strategyTip: '答案要包含「意外撿到免勞力的兔子」以及「他貪圖輕鬆、不勞而獲的想法」兩大關鍵！',
      formulaLabel: '人物轉變公式：意外收穫 ＋ 貪圖輕鬆的錯誤心態 ＋ 行為改變',
      sentenceTemplate: '因為他意外撿到撞死在樹樁上的野兔後，覺得種田太辛苦、不如撿兔子___，於是產生了___的心態。',
      builderBlocks: {
        conclusionChoices: [
          '輕鬆省力，產生了想不勞而獲、碰運氣的心理',
          '對身體不好，醫生建議他坐著休息',
          '已經收穫了足夠吃十年的糧食',
        ],
        evidenceChoices: [
          '便丟下鋤頭天天守在樹樁旁等兔子再撞上來',
          '把鋤頭借給鄰居幫忙播種',
          '改行去市場開了一間餐廳',
        ],
      },
      rubricPoints: [
        '指出他白白撿到野兔後，比較起日曬雨淋的種田覺得苦',
        '點出他貪圖輕鬆、想靠運氣不勞而獲，因此停止耕田去等兔子',
      ],
      requiredKeywords: [
        ['輕鬆', '辛苦', '不勞而獲', '運氣', '偷懶', '貪'],
        ['撿', '撞', '兔子', '樹樁', '等'],
      ],
      modelAnswer:
        '因為農夫意外撿到撞死的兔子後，覺得種田既要日曬雨淋又辛苦，不如在樹旁撿兔子輕鬆省力，因此變得貪圖不勞而獲、只想碰運氣，不再下田耕作。',
    },
    {
      id: 'w5-q5',
      order: 5,
      type: 'mc',
      skill: 'theme',
      skillLabel: '領悟主旨',
      prompt: '讀完《守株待兔》，如果同學在測驗前不溫習，只希望剛好考到自己背過的那一題，我們可以用這個故事勸告他甚麼？',
      keywordsToHighlight: ['勸告', '主旨'],
      evidenceParagraph: 5,
      evidenceSentenceId: 'w5-p5-s1',
      hintLevel1: '先把第 5 段的道理讀一遍，再思考怎樣用在日常生活「溫習與考試」上。',
      strategyTip: '「伸展與應用」題型：把故事道理「不靠偶然幸運，要靠勤勞付出」套入溫習情境，答案一望即知！',
      options: [
        '考試前多坐在樹下祈禱就會考高分',
        '不能抱著僥倖心態等運氣，唯有平時踏實溫習努力付出才會有好成績',
        '下次測驗應該早點交卷回家睡覺',
        '偶然的幸運一定會每次重複發生',
      ],
      correctIndex: 1,
    },
  ],
  storyCardReward: {
    title: '守株待兔・踏實行動卡',
    summary: '偶爾碰上的好運氣不會天天敲門，放下踏實的努力只會讓原本的耕耘荒廢！',
    takeaway: '看見故事裡角色心態前後反轉時，記得用「從前勤勞 ➜ 因為某事 ➜ 心態變了」串起來答題。',
  },
};
