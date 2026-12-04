import type { Passage } from '../../types/curriculum';

export const week8Modern: Passage = {
  id: 'week-8-modern',
  weekNumber: 8,
  genre: 'modern',
  title: '沒有手機的星期天',
  subtitle: '屋企突然無晒 Wi-Fi 又停電，平時機不離手嘅一家人點度過？',
  readingMinutes: 5,
  difficulty: '進階',
  strategyFocus: {
    id: 'strategy-mainidea',
    name: '人物情感前後變化＋首尾呼應',
    badgeIcon: '🎯',
    intro: '現代生活記敘文最常考「人物心情轉變」！一邊讀，一邊記住主角「起初、中間、最後」的心情曲線。',
  },
  predictionQuestion: {
    prompt: '想像一下：如果星期天家裡突然停電一整天，手機和平板都沒電了，你一家人可能會做些甚麼？',
    options: [
      '大家坐在一起無聊嘆氣，甚麼都不做',
      '拿出棋盤、紙牌或蠟燭一起聊天玩遊戲，反而發現久違的樂趣',
      '坐在窗邊一直等到電燈亮起來',
    ],
  },
  paragraphs: [
    {
      index: 1,
      sentences: [
        {
          id: 'w8-p1-s1',
          text: '往常每個星期天早上，我家客廳總是安靜得有些冷清。',
          isTopicSentence: true,
        },
        {
          id: 'w8-p1-s2',
          text: '爸爸盯著平板電腦看新聞，媽媽在手機回覆工作訊息，而我總是捧著遊戲機，連抬頭吃早餐都捨不得。',
        },
        {
          id: 'w8-p1-s3',
          text: '大家明明坐在同一張沙發上，心卻好像隔著幾座大山那麼遠。',
        },
      ],
    },
    {
      index: 2,
      sentences: [
        {
          id: 'w8-p2-s1',
          text: '不料，上個星期天早上九點，大廈突然貼出緊急通告：因為維修地下電纜，全座將暫停供電至傍晚六點。',
        },
        {
          id: 'w8-p2-s2',
          text: '「甚麼？那沒有冷氣又沒有網絡，怎樣過啊！」我頓時垂頭喪氣，連媽媽的電池也只剩下一成。',
          isTopicSentence: true,
        },
        {
          id: 'w8-p2-s3',
          text: '爸爸倒是很爽快，拉開窗簾讓清涼的微風吹進客廳，笑著宣佈：「今天我們就舉辦一個『無螢幕家庭日』吧！」',
        },
      ],
    },
    {
      index: 3,
      sentences: [
        {
          id: 'w8-p3-s1',
          text: '起初我百無聊賴地趴在餐桌上數手指。',
        },
        {
          id: 'w8-p3-s2',
          text: '可是沒多久，媽媽從櫃頂搬出一個塵封已久的舊紙箱，裡面竟藏著飛行棋和一大疊爸爸年輕時的相簿！',
          isTopicSentence: true,
        },
        {
          id: 'w8-p3-s3',
          text: '我們圍在窗邊玩起飛行棋，每當誰的棋子被「撞回家」，客廳就爆出陣陣笑聲；翻開相簿時，爸爸還模仿起自己小時候踢足球的滑稽姿勢，逗得我和媽媽笑彎了腰。',
        },
      ],
    },
    {
      index: 4,
      sentences: [
        {
          id: 'w8-p4-s1',
          text: '不知不覺間，黃昏六點的燈光重新亮起，手機也陸續收到訊息提示聲。',
        },
        {
          id: 'w8-p4-s2',
          text: '不過，這次誰都沒有急著拿起手機，大家繼續圍坐在一起吃晚飯，聊著下午棋盤上的戰績。',
          isTopicSentence: true,
        },
        {
          id: 'w8-p4-s3',
          text: '原來，比起冰冷發光的螢幕，放下手機時彼此真誠的眼神與笑聲，才是最珍貴的電力來源。',
        },
      ],
    },
  ],
  vocab: [
    {
      word: '垂頭喪氣',
      radical: '頁',
      radicalHint: '低著「頭」、失去精氣神，形容遇上挫折或不開心的樣子。',
      meaning: '形容失望、沮喪而提不起精神的樣子。',
      contextTip: '一聽見停電又沒網絡不能打機，作者立刻失望得低頭嘆氣。',
    },
    {
      word: '百無聊賴',
      radical: '心',
      radicalHint: '沒有事情可做，心裡感到非常無聊空虛。',
      meaning: '形容非常無聊，不知做甚麼好。',
      contextTip: '剛開始沒遊戲機玩，作者只能趴在桌上數手指打發時間。',
    },
    {
      word: '塵封已久',
      radical: '土',
      radicalHint: '「塵」上有灰土，指很久沒有打開或使用，表面都積了灰塵。',
      meaning: '擱置了很長時間，表面積滿灰塵。',
      contextTip: '平時大家都看手機，所以舊紙箱裡的飛行棋很久沒人拿出來玩。',
    },
    {
      word: '滑稽',
      radical: '氵',
      radicalHint: '形容動作、表情或說話逗趣可笑，令人忍俊不禁。',
      meaning: '搞笑、有趣，容易逗人發笑。',
      contextTip: '爸爸模仿自己小時候踢波的樣子，逗得全家哈哈大笑。',
    },
  ],
  connectors: [
    {
      phrase: '可是',
      type: 'contrast',
      tip: '轉折雷達！把前面「百無聊賴」的無聊氣氛，轉折成發現舊紙箱寶藏後的歡樂！',
    },
    {
      phrase: '不過',
      type: 'contrast',
      tip: '轉折點題！燈亮有電了，「不過」大家卻沒有馬上拿回手機，反映心態的真正轉變！',
    },
    {
      phrase: '原來',
      type: 'cause',
      tip: '主旨信號！總結這一天從停電中體會到的人生收穫。',
    },
  ],
  questions: [
    {
      id: 'w8-q1',
      order: 1,
      type: 'clue-mc',
      requireEvidenceTap: true,
      skill: 'retrieval',
      skillLabel: '找細節定位',
      prompt: '這座大廈星期天早上為甚麼要暫停供電？',
      keywordsToHighlight: ['為甚麼', '暫停供電'],
      evidenceParagraph: 2,
      evidenceSentenceId: 'w8-p2-s1',
      hintLevel1: '審題先圈「為甚麼暫停供電」，回到第 2 段第 1 句看大廈通告的內容。',
      strategyTip: '通告理由直接寫在「因為……」後面：因為維修地下電纜。',
      options: [
        '因為大廈發起環保節約比賽',
        '因為需要維修地下電纜',
        '因為爸爸故意關掉了家裡的總電掣',
        '因為颱風吹倒了街道上的電燈柱',
      ],
      correctIndex: 1,
    },
    {
      id: 'w8-q2',
      order: 2,
      type: 'mc',
      skill: 'vocab',
      skillLabel: '猜詞與情感變化',
      prompt: '第 2 段作者起初「垂頭喪氣」，第 3 段卻說「百無聊賴」，直到玩飛行棋時才「笑彎了腰」。這反映作者當天的心情經歷了甚麼變化？',
      keywordsToHighlight: ['心情', '經歷了甚麼變化'],
      evidenceParagraph: 3,
      evidenceSentenceId: 'w8-p3-s3',
      hintLevel1: '按時間排一排這三個詞語的心情：先是聽到停電，然後趴在桌上，最後一起玩遊戲看相簿！',
      strategyTip: '把每個階段的心情詞對應出來：沮喪失望（垂頭喪氣）➜ 無聊（百無聊賴）➜ 開心歡樂（笑彎了腰）。',
      options: [
        '從極度興奮變成十分失望',
        '從失望無聊變成開心歡樂',
        '從生氣吵架變成默默睡覺',
        '整天都保持著一樣緊張的心情',
      ],
      correctIndex: 1,
    },
    {
      id: 'w8-q3',
      order: 3,
      type: 'mc',
      skill: 'mainIdea',
      skillLabel: '段落結構與首尾呼應',
      prompt: '比較第 1 段「客廳安靜得冷清、心隔著幾座大山」和第 4 段「復電後沒急著拿手機、圍坐聊天」，作者這樣寫運用了甚麼技巧？',
      keywordsToHighlight: ['比較第 1 段', '第 4 段', '技巧'],
      evidenceParagraph: 4,
      evidenceSentenceId: 'w8-p4-s2',
      hintLevel1: '看看星期天「以前」和「之後」一家人相處的氣氛是不是剛好形成鮮明對比、前後照應？',
      strategyTip: '第 1 段寫有電卻冷清疏離，第 4 段寫復電後依然熱鬧親密，這是「前後對比／首尾呼應」的好寫法！',
      options: [
        '舉出很多科學數據來說明用電量',
        '運用前後對比與呼應，突顯「無螢幕家庭日」令家人關係更親近的改變',
        '介紹大廈維修電纜的詳細工程步驟',
        '抱怨家裡的沙發不夠大，坐不下三個人',
      ],
      correctIndex: 1,
    },
    {
      id: 'w8-q4',
      order: 4,
      type: 'short-answer',
      skill: 'inference',
      skillLabel: '深度推論與細節支持',
      prompt: '為甚麼晚上六點恢復供電、手機響起提示聲後，作者一家人卻「誰都沒有急著拿起手機」？請結合第 3、4 段說明。',
      keywordsToHighlight: ['恢復供電', '沒有急著拿手機', '為甚麼'],
      evidenceParagraph: 4,
      evidenceSentenceId: 'w8-p4-s3',
      hintLevel1: '想想下午「無螢幕家庭日」帶給他們的體驗（玩飛行棋、看舊相簿的笑聲），與最後一句的感悟有甚麼關係！',
      strategyTip: '推理時把「下午一起互動的快樂」和「體會到家人陪伴比手機更珍貴」兩點連接起來，答案就非常透徹！',
      formulaLabel: '深度推論公式：體會到的樂趣（第 3 段）＋ 內心領悟（第 4 段）',
      sentenceTemplate: '因為他們下午一起___，體會到家人真實相處的溫暖與快樂遠勝於___，所以復電後仍想繼續珍惜彼此陪伴的時光。',
      builderBlocks: {
        conclusionChoices: [
          '玩飛行棋和翻看舊相簿，找回了久違的歡笑與親密互動',
          '睡了一整天午覺，忘記手機放在哪裡',
          '已經把手機電池全部用光而且充不進電',
        ],
        evidenceChoices: [
          '體會到家人的眼神與笑聲比冰冷發光的螢幕更珍貴，所以繼續圍坐聊天吃晚飯',
          '覺得看平板新聞和回覆工作訊息比玩棋更有趣',
          '因為晚飯還沒有煮好，只好坐在客廳等待',
        ],
      },
      rubricPoints: [
        '提到下午一起玩飛行棋、看舊相簿的溫馨快樂互動',
        '指出他們感受到家人的陪伴、眼神和笑聲比冰冷的電子螢幕更珍貴',
      ],
      requiredKeywords: [
        ['棋', '相簿', '笑', '開心', '互動', '陪伴', '聊'],
        ['珍貴', '溫暖', '親近', '勝過', '比', '螢幕', '感情'],
      ],
      modelAnswer:
        '因為他們下午一起玩飛行棋和翻看舊相簿，找回了久違的歡聲笑語，體會到家人之間真誠的陪伴與笑聲比冰冷的手機螢幕更珍貴，所以恢復供電後仍選擇繼續圍坐吃飯聊天。',
    },
    {
      id: 'w8-q5',
      order: 5,
      type: 'mc',
      skill: 'theme',
      skillLabel: '領悟主旨與修辭',
      prompt: '文章最後一句說家人彼此的眼神與笑聲是「最珍貴的電力來源」，這句話想表達甚麼主旨？',
      keywordsToHighlight: ['最珍貴的電力來源', '主旨'],
      evidenceParagraph: 4,
      evidenceSentenceId: 'w8-p4-s3',
      hintLevel1: '想一想：「電力」本來給機器用，作者卻用它比喻給「人心／家庭」帶來溫暖和動力的東西！',
      strategyTip: '一語雙關又帶比喻的結尾：呼籲我們不要沉迷電子螢幕，多花時間真誠陪伴家人，為心靈「充電」。',
      options: [
        '笑聲能夠真的發電，讓家裡的冷氣運作起來',
        '提醒大家平時應該少依賴電子產品，多珍惜與家人面對面相處的溫暖時光',
        '建議大廈每逢星期天都應該固定停電一天',
        '說明飛行棋是世界上最有趣的桌遊',
      ],
      correctIndex: 1,
    },
  ],
  storyCardReward: {
    title: '無螢幕星期天・家庭暖心卡',
    summary: '放下冰冷的螢幕，一次停電意外讓客廳重新充滿了玩棋與笑聲，也為家人的心充滿了電。',
    takeaway: '記敘文高階法寶：對比第 1 段和最後一段的場景氣氛，主旨往往一眼看穿！',
  },
};
