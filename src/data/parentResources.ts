export interface ParentResourceLink {
  id: string;
  title: string;
  org: string;
  region: string;
  description: string;
  url: string;
  tags: string[];
}

export const PARENT_RESOURCES: ParentResourceLink[] = [
  {
    id: 'edb-p4-support',
    title: '高小中文分層支援教學模式：四年級讀寫小組輔助教材',
    org: '香港教育局（特殊教育資訊網站）',
    region: '香港',
    description:
      '專為小四讀寫能力稍遜的學生設計，提供免費下載的策略簡報、詞彙表、工作紙及遊戲日活動，循序漸進教授描寫文與記敘文閱讀策略。',
    url: 'https://sense.edb.gov.hk/tc/types-of-special-educational-needs/specific-learning-difficulties/resources/teaching-resources/for-primary-schools/45.html',
    tags: ['免費工作紙', '小四適用', '策略教學'],
  },
  {
    id: 'hk-reading-city',
    title: '香港閱讀城（Hong Kong Reading City）',
    org: '香港教育城 EdCity',
    region: '香港',
    description:
      '全港最大中小學網上閱讀平台，收錄數千本優質中文電子書與試閱章節，支援每日 15 分鐘自主閱讀與好書推介。',
    url: 'https://www.hkreadingcity.net/',
    tags: ['繁體中文', '電子圖書', '課外閱讀'],
  },
  {
    id: 'zhu-six-levels',
    title: '祝新華教授「閱讀能力六層次」評估框架與小學閱讀策劃',
    org: '香港理工大學／香港教育大學／教育局',
    region: '香港',
    description:
      '本應用程式題型設計的核心理論依據：將閱讀理解拆解為「複述、解釋、重整、伸展、評鑑、創意」六個層次，對準香港 TSA 及小學測考常見問法。',
    url: 'https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/chi-edu/resources/primary/lang/curriculum-materials/RaC_Booklet.pdf',
    tags: ['閱讀六層次', '考試題型', '理論依據'],
  },
  {
    id: 'cirn-strategies',
    title: '教育部《閱讀理解策略教學手冊》（柯華葳教授主編）',
    org: '台灣教育部國民及學前教育署 CIRN',
    region: '台灣',
    description:
      '詳細示範如何以「責任遞減」方式（家長示範 ➜ 親子共作 ➜ 孩子獨立完成）教孩子預測、自我提問、找大意及做推論，附完整課堂範例。',
    url: 'https://cirn.k12ea.gov.tw/web1198/List.aspx?fid=7184',
    tags: ['親子共讀', '預測推論', '免費手冊'],
  },
  {
    id: 'huayuworld-idioms',
    title: '全球華文網「成語故事」雙週刊專區',
    org: '中華民國僑務委員會全球華文網',
    region: '免費開放',
    description:
      '免費提供大量附有註釋與典故源流的繁體中文成語故事，語體淺白有趣，非常適合小學中年級每週補充一則文化閱讀。',
    url: 'https://biweekly.huayuworld.org/Category/110',
    tags: ['成語典故', '繁體語體文', '每週補充'],
  },
  {
    id: 'open-source-hanzi',
    title: 'Make Me a Hanzi & Hanzi Writer 開源漢字筆順與部首資料庫',
    org: 'GitHub Open Source (Arphic / MIT)',
    region: '開源專案',
    description:
      '開放原始碼的繁簡中文九千字部首拆解與向量筆順資料庫，配合「部首猜詞術」可協助家長與開發者擴充互動識字練習。',
    url: 'https://github.com/skishore/makemeahanzi',
    tags: ['開源工具', '部首認字', '免費使用'],
  },
];

export const CO_READING_STEPS = [
  {
    step: '第一步：先講大意，唔好急住做卷',
    detail:
      '陪孩子用「朗讀鍵」聽或讀完一段後，先請她口頭用一句話講出「這段發生了甚麼事？」。能講得出口，代表真正讀進腦袋。',
  },
  {
    step: '第二步：玩「用手指點線索」遊戲',
    detail:
      '小四學生最常失分是因為憑感覺作答。讓她把每題的答案所在句子「用手指點出來」再選答案，養成有根有據的習慣。',
  },
  {
    step: '第三步：短答練習「積木公式」',
    detail:
      '面對長短答不用害怕，先從本應用的「積木拼句模式」開始，看懂「結論＋因為文中提到……」的結構後，再逐步自己打字輸入。',
  },
];
