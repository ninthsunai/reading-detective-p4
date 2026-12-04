import type { Passage } from '../../types/curriculum';

export const week3Traditional: Passage = {
  id: 'week-3-traditional',
  weekNumber: 3,
  genre: 'traditional',
  title: '司馬光砸缸',
  subtitle: '危急關頭同伴喊晒救命，七歲嘅司馬光點樣冷靜救人？',
  readingMinutes: 4,
  difficulty: '小四標準',
  strategyFocus: {
    id: 'strategy-shortanswer',
    name: '人物性格題公式：性格＋言行證據',
    badgeIcon: '🧱',
    intro: '分析人物性格時，不能只寫「聰明」兩個字，必須從文中找出他在危急時的「動作」或「說話」來證明！',
  },
  predictionQuestion: {
    prompt: '如果你在庭園裡看見朋友掉進比你還高的深水缸，你第一時間會怎樣想辦法？',
    options: [
      '立刻大聲呼救，跑去叫大人過來幫忙',
      '想辦法把水放出來，例如找東西打破水缸',
      '嘗試直接爬進去拉住對方（小心危險啊！）',
    ],
  },
  paragraphs: [
    {
      index: 1,
      sentences: [
        {
          id: 'w3-p1-s1',
          text: '北宋時期，有一位名叫司馬光的男孩，從小就喜歡讀書，遇事也愛動腦筋思考。',
          isTopicSentence: true,
        },
        {
          id: 'w3-p1-s2',
          text: '有一年秋天，剛滿七歲的司馬光和幾位鄰居小朋友在庭院裡玩捉迷藏。',
        },
        {
          id: 'w3-p1-s3',
          text: '院子裡的假山旁邊，擺著一口高過小孩頭頂的裝飾大水缸，裡面盛滿了清澈的水。',
        },
      ],
    },
    {
      index: 2,
      sentences: [
        {
          id: 'w3-p2-s1',
          text: '大家玩得正興高采烈時，其中一個小男孩想找個隱蔽的地方躲起來，竟然爬到水缸邊緣上。',
        },
        {
          id: 'w3-p2-s2',
          text: '誰知缸邊長滿了濕滑的青苔，小男孩腳下一滑，「撲通」一聲掉進了深水缸裡。',
        },
        {
          id: 'w3-p2-s3',
          text: '水缸既高又深，小男孩在水裡不斷掙扎嗆水，情況萬分危急！',
          isTopicSentence: true,
        },
      ],
    },
    {
      index: 3,
      sentences: [
        {
          id: 'w3-p3-s1',
          text: '其他孩子從未見過這種場面，頓時嚇得魂飛魄散。',
        },
        {
          id: 'w3-p3-s2',
          text: '有的站在原地放聲大哭，有的嚇得拔腿就跑，想去村口找大人求救。',
        },
        {
          id: 'w3-p3-s3',
          text: '但是，大人住得較遠，一來一回恐怕已經來不及了。',
          isTopicSentence: true,
        },
      ],
    },
    {
      index: 4,
      sentences: [
        {
          id: 'w3-p4-s1',
          text: '就在這千鈞一髮之際，唯獨司馬光沒有慌張，反而迅速環顧四周尋找辦法。',
          isTopicSentence: true,
        },
        {
          id: 'w3-p4-s2',
          text: '他心想：「水缸太高，我人小拉不出他；不如讓水自己流走！」',
        },
        {
          id: 'w3-p4-s3',
          text: '於是他咬緊牙關，雙手用力抱起地上的一塊大石頭，對準水缸底部狠狠砸下去。',
        },
        {
          id: 'w3-p4-s4',
          text: '「嘩啦」一聲，陶瓷水缸破了一個大洞，缸水洶湧流出，落水的小男孩終於獲救了。',
        },
      ],
    },
    {
      index: 5,
      sentences: [
        {
          id: 'w3-p5-s1',
          text: '大人們趕到後看見這番景象，都稱讚司馬光在危機面前沉著冷靜，懂得變通救人。',
          isTopicSentence: true,
        },
      ],
    },
  ],
  vocab: [
    {
      word: '興高采烈',
      radical: '八',
      radicalHint: '「興」指興致，「烈」指濃厚，形容大家玩得非常開心投入。',
      meaning: '形容情緒高漲、十分高興的樣子。',
      contextTip: '小朋友一起在庭院玩捉迷藏，氣氛十分愉快。',
    },
    {
      word: '魂飛魄散',
      radical: '鬼',
      radicalHint: '「魂」和「魄」常指人的精神，合起來誇張形容嚇得失去主意。',
      meaning: '形容極度驚恐害怕，不知所措。',
      contextTip: '看見同伴突然掉進大水缸，其他小孩又哭又跑。',
    },
    {
      word: '千鈞一髮',
      radical: '釒',
      radicalHint: '「鈞」是古代很重的重量單位，用一根頭髮吊著極重的東西，比喻極度危險。',
      meaning: '比喻情況極度危急，容不得半點耽誤。',
      contextTip: '小男孩在水缸裡嗆水，大人又住得遠，時間非常緊迫。',
    },
    {
      word: '變通',
      radical: '辵',
      radicalHint: '「通」有辶（辵字部），代表道路暢通；指不墨守成規，靈活想出新方法。',
      meaning: '懂得根據實際情況靈活改變方法，不死板。',
      contextTip: '人小拉不出同伴，司馬光改成「放走缸裡的水」，這就是懂得變通。',
    },
  ],
  connectors: [
    {
      phrase: '但是',
      type: 'contrast',
      tip: '轉折雷達！說明為甚麼跑去找大人來不及，襯托司馬光必須立刻另想辦法的急迫。',
    },
    {
      phrase: '反而',
      type: 'contrast',
      tip: '對比信號！把其他孩子的驚慌失措，跟司馬光的冷靜形成強烈對比。',
    },
    {
      phrase: '於是',
      type: 'sequence',
      tip: '承接前面想出好主意，引出司馬光抱起大石頭砸缸的行動。',
    },
  ],
  questions: [
    {
      id: 'w3-q1',
      order: 1,
      type: 'clue-mc',
      requireEvidenceTap: true,
      skill: 'retrieval',
      skillLabel: '找細節定位',
      prompt: '小男孩為甚麼會掉進庭院裡的大水缸？',
      keywordsToHighlight: ['小男孩', '為甚麼', '掉進'],
      evidenceParagraph: 2,
      evidenceSentenceId: 'w3-p2-s2',
      hintLevel1: '回到第 2 段找找「腳下一滑」前後的環境線索。',
      strategyTip: '審題鎖定「為甚麼掉進」，第 2 段清楚交代了他爬到水缸邊躲藏，加上缸邊長滿濕滑的青苔而滑倒。',
      options: [
        '因為司馬光不小心推了他一把',
        '因為他想躲藏而爬上缸邊，被濕滑的青苔滑倒',
        '因為大風把他吹進水缸裡',
        '因為他口渴想彎腰喝缸裡的水',
      ],
      correctIndex: 1,
    },
    {
      id: 'w3-q2',
      order: 2,
      type: 'mc',
      skill: 'vocab',
      skillLabel: '猜詞與反義對比',
      prompt: '第 3 段說其他孩子嚇得「魂飛魄散」，第 5 段卻稱讚司馬光「沉著冷靜」。這兩個詞語屬於甚麼關係？',
      keywordsToHighlight: ['魂飛魄散', '沉著冷靜', '關係'],
      evidenceParagraph: 3,
      evidenceSentenceId: 'w3-p3-s1',
      hintLevel1: '想想其他小孩又哭又逃的表現，和司馬光細心觀察四周的表現是否剛好相反？',
      strategyTip: '作者故意把同伴的「驚慌失措（魂飛魄散）」和司馬光的「鎮定冷靜」對比，寫法上稱為反襯，詞義則是反義關係。',
      options: ['近義詞', '反義詞', '因果關係', '時間順序'],
      correctIndex: 1,
    },
    {
      id: 'w3-q3',
      order: 3,
      type: 'mc',
      skill: 'connector',
      skillLabel: '捉連接詞與推論',
      prompt: '第 3 段用「但是」指出「大人住得較遠」，這句話在故事中有甚麼重要作用？',
      keywordsToHighlight: ['但是', '大人住得較遠', '作用'],
      evidenceParagraph: 3,
      evidenceSentenceId: 'w3-p3-s3',
      hintLevel1: '如果等大人跑過來救人，缸裡的小男孩會怎樣？這說明司馬光當機立斷有多重要。',
      strategyTip: '「但是」指出跑去叫大人的方法行不通，從而突顯司馬光就地取材砸缸救人的急智和必要性。',
      options: [
        '批評村裡的大人都不願意幫忙小朋友',
        '說明找大人遠水救不了近火，突顯司馬光必須立刻另想辦法的急切性',
        '交代小男孩後來自己從水缸裡爬出來了',
        '說明這座庭院的位置非常偏僻荒涼',
      ],
      correctIndex: 1,
    },
    {
      id: 'w3-q4',
      order: 4,
      type: 'short-answer',
      skill: 'inference',
      skillLabel: '人物性格分析',
      prompt: '從「司馬光砸缸」這件事，你認為七歲的司馬光是一個怎樣的孩子？請結合文中他的表現說明。',
      keywordsToHighlight: ['司馬光', '怎樣的孩子', '文中表現'],
      evidenceParagraph: 4,
      evidenceSentenceId: 'w3-p4-s3',
      hintLevel1: '記得用性格題公式：先寫「性格特點（如冷靜／機智）」，再接「因為文中提到……（抱石砸缸讓水流走）」。',
      strategyTip: '高小人物題一定要有「性格詞＋具體言行證據」兩部分，不能只寫「他很聰明」就停筆喔！',
      formulaLabel: '人物性格公式：我認為他是一個［性格特點］的孩子 ＋ 因為文中提到［具體行為］',
      sentenceTemplate: '我認為司馬光是一個___的孩子，因為當大家慌張哭跑時，他沒有慌張，反而___。',
      builderBlocks: {
        conclusionChoices: [
          '沉著冷靜、聰明機智又懂得變通',
          '膽小怕事、愛哭鬧',
          '貪玩調皮、愛搞破壞',
        ],
        evidenceChoices: [
          '想到人小拉不動同伴，便抱起大石頭砸破水缸讓水流出，成功救人',
          '馬上哭著跑回屋裡叫媽媽過來處理',
          '只顧著自己繼續玩捉迷藏',
        ],
      },
      rubricPoints: [
        '寫出合適的人物性格特點（例如：冷靜、機智、聰明、勇敢、懂得變通）',
        '寫出他在文中的具體言行證據（見同伴哭跑仍不慌張，抱石砸破水缸讓水流走救人）',
      ],
      requiredKeywords: [
        ['冷靜', '沉著', '機智', '聰明', '變通', '勇敢', '鎮定'],
        ['石', '砸', '破', '缸', '水', '救'],
      ],
      modelAnswer:
        '我認為司馬光是一個沉著冷靜又機智懂得變通的孩子，因為當同伴掉進水缸、大家都嚇得哭跑時，他沒有慌張，反而迅速想到人小拉不動同伴，於是抱起大石頭砸破水缸讓水流走，成功救回同伴。',
    },
    {
      id: 'w3-q5',
      order: 5,
      type: 'mc',
      skill: 'theme',
      skillLabel: '領悟主旨',
      prompt: '司馬光在這次事件中打破了「拉人出來」的常規想法，改成「放走缸裡的水」。這告訴我們遇到困難時應該怎樣做？',
      keywordsToHighlight: ['告訴我們', '遇到困難'],
      evidenceParagraph: 5,
      evidenceSentenceId: 'w3-p5-s1',
      hintLevel1: '參考第 5 段大人們稱讚司馬光的兩個關鍵詞！',
      strategyTip: '從故事結果與他人評價提煉道理：「沉著冷靜」加上「懂得變通」，就是解決難題的鑰匙。',
      options: [
        '只要多搬重物就能變得力氣大',
        '遇到危機要保持冷靜，多從不同角度靈活變通找解決辦法',
        '以後千萬不要走進任何庭院玩遊戲',
        '做任何事都應該先破壞身邊的物品',
      ],
      correctIndex: 1,
    },
  ],
  storyCardReward: {
    title: '司馬光砸缸・急智勳章',
    summary: '遇上難題時慌張只會浪費時間，冷靜觀察環境並懂得逆向變通，就能找到救命好方法！',
    takeaway: '人物性格題必勝口訣：性格特點（如冷靜機智）＋ 因為文中寫他（具體行動）！',
  },
};
