import type { Passage } from '../../types/curriculum';

export const week1Idiom: Passage = {
  id: 'week-1-idiom',
  weekNumber: 1,
  genre: 'idiom',
  title: '畫蛇添足',
  subtitle: '明明畫得最快，點解最後反而飲唔到酒？',
  readingMinutes: 4,
  difficulty: '入門',
  strategyFocus: {
    id: 'strategy-5w1h',
    name: '六何法 5W1H 故事拼圖',
    badgeIcon: '🧩',
    intro: '讀故事前，用「何時、何地、何人、何事、為何、如何」六塊拼圖把事件整理清楚，就不會漏掉因果線索！',
  },
  predictionQuestion: {
    prompt: '未讀文章前，單看題目《畫蛇添足》，你猜畫蛇的時候幫蛇畫上腳，結果會點樣？',
    options: [
      '條蛇會畫得更威風，拿到冠軍獎品',
      '做多餘的事反而浪費時間，搞砸原本的好成績',
      '大家會跟著一起幫蛇畫上翅膀',
    ],
  },
  paragraphs: [
    {
      index: 1,
      sentences: [
        {
          id: 'w1-p1-s1',
          text: '戰國時候，楚國有一戶大戶人家舉行祭祀典禮。',
          isTopicSentence: true,
        },
        {
          id: 'w1-p1-s2',
          text: '典禮結束後，主人拿出一壺香醇的美酒，打算賞賜給幫忙辦事的門客。',
        },
        {
          id: 'w1-p1-s3',
          text: '可是門客有好幾位，只有一壺酒，根本不夠所有人平分。',
        },
      ],
    },
    {
      index: 2,
      sentences: [
        {
          id: 'w1-p2-s1',
          text: '於是，其中一位門客想出一個公平的辦法，提議大家一起在地上比賽畫蛇。',
          isTopicSentence: true,
        },
        {
          id: 'w1-p2-s2',
          text: '誰能最先畫完一條蛇，這壺美酒就歸誰獨享。',
        },
        {
          id: 'w1-p2-s3',
          text: '眾人聽後紛紛贊成，拿起樹枝就在沙地上專心致志地畫起來。',
        },
      ],
    },
    {
      index: 3,
      sentences: [
        {
          id: 'w1-p3-s1',
          text: '沒過多久，有一個人憑著熟練的筆法，最先畫好了一條栩栩如生的蛇。',
        },
        {
          id: 'w1-p3-s2',
          text: '他見其他同伴還在低頭趕畫，便得意洋洋地笑起來。',
        },
        {
          id: 'w1-p3-s3',
          text: '然而，他沒有立刻舉杯飲酒，反而自負地想：「時間還早呢！不如我替蛇添上幾隻腳，顯得我畫得更厲害！」',
        },
        {
          id: 'w1-p3-s4',
          text: '說罷，他拿起樹枝又在蛇身兩旁畫起腳來。',
        },
      ],
    },
    {
      index: 4,
      sentences: [
        {
          id: 'w1-p4-s1',
          text: '就在他剛畫完蛇腳的時候，旁邊另一位門客已經把蛇畫好了，順手就把那壺酒搶了過去。',
        },
        {
          id: 'w1-p4-s2',
          text: '那位搶先喝到酒的門客笑著說：「蛇本來就沒有腳，你為蛇添上腳，畫的已經不是蛇了！」',
        },
        {
          id: 'w1-p4-s3',
          text: '因此，最初畫完蛇的人只能呆站在一旁，眼睜睜看著美酒落入別人手裡。',
          isTopicSentence: true,
        },
      ],
    },
    {
      index: 5,
      sentences: [
        {
          id: 'w1-p5-s1',
          text: '後來人們用「畫蛇添足」這個成語，比喻做多餘而沒有必要的事，結果反而把事情弄糟。',
          isTopicSentence: true,
        },
      ],
    },
  ],
  vocab: [
    {
      word: '賞賜',
      radical: '貝',
      radicalHint: '「賞」和「賜」都有「貝」字部，古時貝殼作貨幣，代表把財物或獎品送給下屬。',
      meaning: '長輩或主人把物品贈送給下屬作獎勵。',
      contextTip: '主人拿美酒「賞賜」幫忙辦事的門客，就是獎勵他們。',
    },
    {
      word: '專心致志',
      radical: '心',
      radicalHint: '「志」下有「心」，表示把整個心思和意志都集中在一件事上。',
      meaning: '心思高度集中，一點也不分心。',
      contextTip: '大家都想贏得美酒，所以拿起樹枝專心畫蛇。',
    },
    {
      word: '栩栩如生',
      radical: '木',
      radicalHint: '「栩」原指一種樹，詞語形容圖畫或雕刻像真的一樣有生氣。',
      meaning: '形容藝術作品或圖畫非常逼真，好像活的一樣。',
      contextTip: '他技巧很熟練，很快就把蛇畫得像真的一樣。',
    },
    {
      word: '自負',
      radical: '貝',
      radicalHint: '自以為很了不起、過分自信。',
      meaning: '過度相信自己的能力，看輕別人。',
      contextTip: '他見別人還沒畫完就得意地多畫蛇腳，顯出驕傲自滿。',
    },
  ],
  connectors: [
    {
      phrase: '於是',
      type: 'sequence',
      tip: '「於是」表示緊接前面「酒不夠分」的問題，引出大家想到的解決辦法。',
    },
    {
      phrase: '然而',
      type: 'contrast',
      tip: '轉折雷達！後面帶出他明明已經贏了，卻做出意想不到失誤的關鍵轉折。',
    },
    {
      phrase: '因此',
      type: 'cause',
      tip: '因果信號！總結多畫蛇腳帶來的最後結果。',
    },
  ],
  questions: [
    {
      id: 'w1-q1',
      order: 1,
      type: 'clue-mc',
      requireEvidenceTap: true,
      skill: 'retrieval',
      skillLabel: '找細節定位',
      prompt: '門客們為甚麼要比賽在地上畫蛇？',
      keywordsToHighlight: ['為甚麼', '比賽畫蛇'],
      evidenceParagraph: 1,
      evidenceSentenceId: 'w1-p1-s3',
      hintLevel1: '先用六何法找「起因」，看看第 1 段最後一句為甚麼不能直接喝酒。',
      strategyTip: '審題先圈「為甚麼」和「比賽畫蛇」，回到第 1 段就能找到「只有一壺酒，根本不夠所有人平分」這個原因。',
      options: [
        '因為主人想測試誰的畫功最好才聘請他',
        '因為門客有多位，但只有一壺酒，不夠所有人平分',
        '因為祭祀典禮規定一定要在沙地上畫動物',
        '因為門客們吃飽飯後覺得很無聊',
      ],
      correctIndex: 1,
    },
    {
      id: 'w1-q2',
      order: 2,
      type: 'mc',
      skill: 'vocab',
      skillLabel: '猜詞與同義詞',
      prompt: '第 3 段中「得意洋洋」和「自負」兩詞，反映該名門客當時的心態最接近哪個詞語？',
      keywordsToHighlight: ['得意洋洋', '自負', '心態'],
      evidenceParagraph: 3,
      evidenceSentenceId: 'w1-p3-s2',
      hintLevel1: '回到第 3 段，看看他畫完蛇看見別人還在低頭趕畫時的動作和想法。',
      strategyTip: '題目常運用「同義詞變裝」：原文寫「得意洋洋、自負」，選項換成近義詞「驕傲自滿」。',
      options: ['緊張慌亂', '謙虛有禮', '驕傲自滿', '灰心失望'],
      correctIndex: 2,
    },
    {
      id: 'w1-q3',
      order: 3,
      type: 'mc',
      skill: 'mainIdea',
      skillLabel: '歸納段意',
      prompt: '第 3 段主要講述甚麼內容？',
      keywordsToHighlight: ['第 3 段', '主要'],
      evidenceParagraph: 3,
      evidenceSentenceId: 'w1-p3-s3',
      hintLevel1: '讀完第 3 段後，抓出最先畫好蛇的人做了哪件反常的事。',
      strategyTip: '段意要抓住段落核心事件：第 3 段重點不在他畫得多快，而是「然而」後面他替畫好的蛇多添上腳。',
      options: [
        '所有門客都在沙地上專心畫蛇',
        '最先畫完蛇的人因自滿而多此一舉替蛇畫腳',
        '另一位門客搶先喝光了壺裡的美酒',
        '主人讚賞門客的蛇畫得像真的一樣',
      ],
      correctIndex: 1,
    },
    {
      id: 'w1-q4',
      order: 4,
      type: 'short-answer',
      skill: 'inference',
      skillLabel: '推論與因果分析',
      prompt: '最初最先畫完蛇的門客，最後為甚麼喝不到那壺酒？請結合文章內容說明。',
      keywordsToHighlight: ['最先畫完', '為甚麼', '喝不到'],
      evidenceParagraph: 4,
      evidenceSentenceId: 'w1-p4-s2',
      hintLevel1: '運用因果公式：既要答出他「多做了甚麼事」，也要提到旁邊門客的理由（蛇本來沒有腳＋被搶先）。',
      strategyTip: '短答要寫完整因果：先指出他「多此一舉為蛇添腳」，再交代「結果被第二位畫完的門客搶先取酒，且蛇本無腳」。',
      formulaLabel: '原因題滿分公式：直接原因（多做了甚麼）＋ 導致的結果（為何輸掉）',
      sentenceTemplate: '因為他明明已先畫完蛇，卻自滿地___，結果不僅___，還畫錯了蛇沒有腳的特徵。',
      builderBlocks: {
        conclusionChoices: [
          '驕傲地替蛇畫上多餘的腳，浪費時間',
          '忘記拿起樹枝繼續畫畫',
          '嫌棄那壺酒不夠香醇而送給別人',
        ],
        evidenceChoices: [
          '被另一位畫完蛇的門客搶走美酒，而且蛇本來就沒有腳',
          '樹枝突然折斷，沒辦法再畫任何圖案',
          '主人改變主意，把酒收起來留到明天',
        ],
      },
      rubricPoints: [
        '指出他自滿／多此一舉為蛇畫上多餘的腳',
        '說明因此被另一位剛畫完的門客搶走酒（或指出蛇本來沒有腳）',
      ],
      requiredKeywords: [
        ['添', '畫', '腳', '多餘', '多此一舉'],
        ['搶', '拿走', '別人', '另一位', '輸', '沒有腳', '不是蛇'],
      ],
      modelAnswer:
        '因為他雖然最先畫好蛇，卻驕傲自滿地替蛇添上多餘的腳，結果被另一位隨後畫完的門客搶先拿走美酒，而且蛇本來就沒有腳。',
    },
    {
      id: 'w1-q5',
      order: 5,
      type: 'mc',
      skill: 'theme',
      skillLabel: '領悟主旨',
      prompt: '《畫蛇添足》這個故事最想告訴我們甚麼道理？',
      keywordsToHighlight: ['故事', '告訴我們', '道理'],
      evidenceParagraph: 5,
      evidenceSentenceId: 'w1-p5-s1',
      hintLevel1: '主旨通常藏在最末一段！快看看第 5 段的總結句。',
      strategyTip: '成語故事的最後一段幾乎都會直接點出主旨，留意「比喻……」後面的核心道理。',
      options: [
        '畫畫時要發揮創意，幫動物加上特別的部位',
        '做事應該腳踏實地，切忌做多餘無益的事，否則弄巧反拙',
        '只要動作比別人快，做任何事情都一定會成功',
        '與朋友聚會時應該準備足夠的飲料才公平',
      ],
      correctIndex: 1,
    },
  ],
  storyCardReward: {
    title: '畫蛇添足・智慧錦囊',
    summary: '做事已經達到目標時，不要因為驕傲自滿而加上無謂的步驟，免得弄巧反拙。',
    takeaway: '六何法拼圖口訣：人、時、地、起因、經過、結果，六格填滿即破案！',
  },
};
