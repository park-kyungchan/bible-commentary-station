/**
 * REDACTED 목사 성경 연구 & 설교 워크스테이션 (성경주혜주석)
 * 성경 66권 마스터, 다역본 본문, 8종 주석, 원어 스트롱코드,
 * [심층 구절 관주 (Cross-References)] 및 [인물·주제 연쇄 관주 (Chain-Reference: 이삭, 아브라함 등)] 실데이터베이스
 */

const BIBLE_DATABASE = {
  // 성경 66권 전체 메타데이터 (OSIS코드, 한글명, 약어, 영문명, 구약/신약, 분류, 전체 장수, 전체 절수, 장 배열)
  books: [
    { id: "GEN", name: "창세기", abbr: "창", name_en: "Genesis", test: "OT", category: "율법서", total_ch: 50, total_vs: 1533, chapters: Array.from({ length: 50 }, (_, i) => i + 1) },
    { id: "EXO", name: "출애굽기", abbr: "출", name_en: "Exodus", test: "OT", category: "율법서", total_ch: 40, total_vs: 1213, chapters: Array.from({ length: 40 }, (_, i) => i + 1) },
    { id: "LEV", name: "레위기", abbr: "레", name_en: "Leviticus", test: "OT", category: "율법서", total_ch: 27, total_vs: 859, chapters: Array.from({ length: 27 }, (_, i) => i + 1) },
    { id: "NUM", name: "민수기", abbr: "민", name_en: "Numbers", test: "OT", category: "율법서", total_ch: 36, total_vs: 1288, chapters: Array.from({ length: 36 }, (_, i) => i + 1) },
    { id: "DEU", name: "신명기", abbr: "신", name_en: "Deuteronomy", test: "OT", category: "율법서", total_ch: 34, total_vs: 959, chapters: Array.from({ length: 34 }, (_, i) => i + 1) },
    { id: "JOS", name: "여호수아", abbr: "수", name_en: "Joshua", test: "OT", category: "역사서", total_ch: 24, total_vs: 658, chapters: Array.from({ length: 24 }, (_, i) => i + 1) },
    { id: "JDG", name: "사사기", abbr: "삿", name_en: "Judges", test: "OT", category: "역사서", total_ch: 21, total_vs: 618, chapters: Array.from({ length: 21 }, (_, i) => i + 1) },
    { id: "RUT", name: "룻기", abbr: "룻", name_en: "Ruth", test: "OT", category: "역사서", total_ch: 4, total_vs: 85, chapters: Array.from({ length: 4 }, (_, i) => i + 1) },
    { id: "1SA", name: "사무엘상", abbr: "삼상", name_en: "1 Samuel", test: "OT", category: "역사서", total_ch: 31, total_vs: 809, chapters: Array.from({ length: 31 }, (_, i) => i + 1) },
    { id: "2SA", name: "사무엘하", abbr: "삼하", name_en: "2 Samuel", test: "OT", category: "역사서", total_ch: 24, total_vs: 695, chapters: Array.from({ length: 24 }, (_, i) => i + 1) },
    { id: "1KI", name: "열왕기상", abbr: "왕상", name_en: "1 Kings", test: "OT", category: "역사서", total_ch: 22, total_vs: 816, chapters: Array.from({ length: 22 }, (_, i) => i + 1) },
    { id: "2KI", name: "열왕기하", abbr: "왕하", name_en: "2 Kings", test: "OT", category: "역사서", total_ch: 25, total_vs: 719, chapters: Array.from({ length: 25 }, (_, i) => i + 1) },
    { id: "1CH", name: "역대상", abbr: "대상", name_en: "1 Chronicles", test: "OT", category: "역사서", total_ch: 29, total_vs: 942, chapters: Array.from({ length: 29 }, (_, i) => i + 1) },
    { id: "2CH", name: "역대하", abbr: "대하", name_en: "2 Chronicles", test: "OT", category: "역사서", total_ch: 36, total_vs: 822, chapters: Array.from({ length: 36 }, (_, i) => i + 1) },
    { id: "EZR", name: "에스라", abbr: "스", name_en: "Ezra", test: "OT", category: "역사서", total_ch: 10, total_vs: 280, chapters: Array.from({ length: 10 }, (_, i) => i + 1) },
    { id: "NEH", name: "느헤미야", abbr: "느", name_en: "Nehemiah", test: "OT", category: "역사서", total_ch: 13, total_vs: 406, chapters: Array.from({ length: 13 }, (_, i) => i + 1) },
    { id: "EST", name: "에스더", abbr: "에", name_en: "Esther", test: "OT", category: "역사서", total_ch: 10, total_vs: 167, chapters: Array.from({ length: 10 }, (_, i) => i + 1) },
    { id: "JOB", name: "욥기", abbr: "욥", name_en: "Job", test: "OT", category: "시가서", total_ch: 42, total_vs: 1070, chapters: Array.from({ length: 42 }, (_, i) => i + 1) },
    { id: "PSA", name: "시편", abbr: "시", name_en: "Psalms", test: "OT", category: "시가서", total_ch: 150, total_vs: 2461, chapters: Array.from({ length: 150 }, (_, i) => i + 1) },
    { id: "PRO", name: "잠언", abbr: "잠", name_en: "Proverbs", test: "OT", category: "시가서", total_ch: 31, total_vs: 915, chapters: Array.from({ length: 31 }, (_, i) => i + 1) },
    { id: "ECC", name: "전도서", abbr: "전", name_en: "Ecclesiastes", test: "OT", category: "시가서", total_ch: 12, total_vs: 222, chapters: Array.from({ length: 12 }, (_, i) => i + 1) },
    { id: "SNG", name: "아가", abbr: "아", name_en: "Song of Solomon", test: "OT", category: "시가서", total_ch: 8, total_vs: 118, chapters: Array.from({ length: 8 }, (_, i) => i + 1) },
    { id: "ISA", name: "이사야", abbr: "사", name_en: "Isaiah", test: "OT", category: "대예언서", total_ch: 66, total_vs: 1292, chapters: Array.from({ length: 66 }, (_, i) => i + 1) },
    { id: "JER", name: "예레미야", abbr: "렘", name_en: "Jeremiah", test: "OT", category: "대예언서", total_ch: 52, total_vs: 1364, chapters: Array.from({ length: 52 }, (_, i) => i + 1) },
    { id: "LAM", name: "예레미야애가", abbr: "애", name_en: "Lamentations", test: "OT", category: "대예언서", total_ch: 5, total_vs: 154, chapters: Array.from({ length: 5 }, (_, i) => i + 1) },
    { id: "EZK", name: "에스겔", abbr: "겔", name_en: "Ezekiel", test: "OT", category: "대예언서", total_ch: 48, total_vs: 1273, chapters: Array.from({ length: 48 }, (_, i) => i + 1) },
    { id: "DAN", name: "다니엘", abbr: "단", name_en: "Daniel", test: "OT", category: "대예언서", total_ch: 12, total_vs: 357, chapters: Array.from({ length: 12 }, (_, i) => i + 1) },
    { id: "HOS", name: "호세아", abbr: "호", name_en: "Hosea", test: "OT", category: "소예언서", total_ch: 14, total_vs: 197, chapters: Array.from({ length: 14 }, (_, i) => i + 1) },
    { id: "JOL", name: "요엘", abbr: "욜", name_en: "Joel", test: "OT", category: "소예언서", total_ch: 3, total_vs: 73, chapters: Array.from({ length: 3 }, (_, i) => i + 1) },
    { id: "AMO", name: "아모스", abbr: "암", name_en: "Amos", test: "OT", category: "소예언서", total_ch: 9, total_vs: 146, chapters: Array.from({ length: 9 }, (_, i) => i + 1) },
    { id: "OBA", name: "오바댜", abbr: "옵", name_en: "Obadiah", test: "OT", category: "소예언서", total_ch: 1, total_vs: 21, chapters: Array.from({ length: 1 }, (_, i) => i + 1) },
    { id: "JON", name: "요나", abbr: "욘", name_en: "Jonah", test: "OT", category: "소예언서", total_ch: 4, total_vs: 48, chapters: Array.from({ length: 4 }, (_, i) => i + 1) },
    { id: "MIC", name: "미가", abbr: "미", name_en: "Micah", test: "OT", category: "소예언서", total_ch: 7, total_vs: 105, chapters: Array.from({ length: 7 }, (_, i) => i + 1) },
    { id: "NAM", name: "나훔", abbr: "나", name_en: "Nahum", test: "OT", category: "소예언서", total_ch: 3, total_vs: 47, chapters: Array.from({ length: 3 }, (_, i) => i + 1) },
    { id: "HAB", name: "하박국", abbr: "합", name_en: "Habakkuk", test: "OT", category: "소예언서", total_ch: 3, total_vs: 56, chapters: Array.from({ length: 3 }, (_, i) => i + 1) },
    { id: "ZEP", name: "스바냐", abbr: "습", name_en: "Zephaniah", test: "OT", category: "소예언서", total_ch: 3, total_vs: 53, chapters: Array.from({ length: 3 }, (_, i) => i + 1) },
    { id: "HAG", name: "학개", abbr: "학", name_en: "Haggai", test: "OT", category: "소예언서", total_ch: 2, total_vs: 38, chapters: Array.from({ length: 2 }, (_, i) => i + 1) },
    { id: "ZEC", name: "스가랴", abbr: "슥", name_en: "Zechariah", test: "OT", category: "소예언서", total_ch: 14, total_vs: 211, chapters: Array.from({ length: 14 }, (_, i) => i + 1) },
    { id: "MAL", name: "말라기", abbr: "말", name_en: "Malachi", test: "OT", category: "소예언서", total_ch: 4, total_vs: 55, chapters: Array.from({ length: 4 }, (_, i) => i + 1) },
    { id: "MAT", name: "마태복음", abbr: "마", name_en: "Matthew", test: "NT", category: "복음서", total_ch: 28, total_vs: 1071, chapters: Array.from({ length: 28 }, (_, i) => i + 1) },
    { id: "MRK", name: "마가복음", abbr: "막", name_en: "Mark", test: "NT", category: "복음서", total_ch: 16, total_vs: 678, chapters: Array.from({ length: 16 }, (_, i) => i + 1) },
    { id: "LUK", name: "누가복음", abbr: "눅", name_en: "Luke", test: "NT", category: "복음서", total_ch: 24, total_vs: 1151, chapters: Array.from({ length: 24 }, (_, i) => i + 1) },
    { id: "JHN", name: "요한복음", abbr: "요", name_en: "John", test: "NT", category: "복음서", total_ch: 21, total_vs: 879, chapters: Array.from({ length: 21 }, (_, i) => i + 1) },
    { id: "ACT", name: "사도행전", abbr: "행", name_en: "Acts", test: "NT", category: "역사서", total_ch: 28, total_vs: 1007, chapters: Array.from({ length: 28 }, (_, i) => i + 1) },
    { id: "ROM", name: "로마서", abbr: "롬", name_en: "Romans", test: "NT", category: "바울서신", total_ch: 16, total_vs: 433, chapters: Array.from({ length: 16 }, (_, i) => i + 1) },
    { id: "1CO", name: "고린도전서", abbr: "고전", name_en: "1 Corinthians", test: "NT", category: "바울서신", total_ch: 16, total_vs: 437, chapters: Array.from({ length: 16 }, (_, i) => i + 1) },
    { id: "2CO", name: "고린도후서", abbr: "고후", name_en: "2 Corinthians", test: "NT", category: "바울서신", total_ch: 13, total_vs: 256, chapters: Array.from({ length: 13 }, (_, i) => i + 1) },
    { id: "GAL", name: "갈라디아서", abbr: "갈", name_en: "Galatians", test: "NT", category: "바울서신", total_ch: 6, total_vs: 149, chapters: Array.from({ length: 6 }, (_, i) => i + 1) },
    { id: "EPH", name: "에베소서", abbr: "엡", name_en: "Ephesians", test: "NT", category: "바울서신", total_ch: 6, total_vs: 155, chapters: Array.from({ length: 6 }, (_, i) => i + 1) },
    { id: "PHP", name: "빌립보서", abbr: "빌", name_en: "Philippians", test: "NT", category: "바울서신", total_ch: 4, total_vs: 104, chapters: Array.from({ length: 4 }, (_, i) => i + 1) },
    { id: "COL", name: "골로새서", abbr: "골", name_en: "Colossians", test: "NT", category: "바울서신", total_ch: 4, total_vs: 95, chapters: Array.from({ length: 4 }, (_, i) => i + 1) },
    { id: "1TH", name: "데살로니가전서", abbr: "살전", name_en: "1 Thessalonians", test: "NT", category: "바울서신", total_ch: 5, total_vs: 89, chapters: Array.from({ length: 5 }, (_, i) => i + 1) },
    { id: "2TH", name: "데살로니가후서", abbr: "살후", name_en: "2 Thessalonians", test: "NT", category: "바울서신", total_ch: 3, total_vs: 47, chapters: Array.from({ length: 3 }, (_, i) => i + 1) },
    { id: "1TI", name: "디모데전서", abbr: "딤전", name_en: "1 Timothy", test: "NT", category: "바울서신", total_ch: 6, total_vs: 113, chapters: Array.from({ length: 6 }, (_, i) => i + 1) },
    { id: "2TI", name: "디모데후서", abbr: "딤후", name_en: "2 Timothy", test: "NT", category: "바울서신", total_ch: 4, total_vs: 83, chapters: Array.from({ length: 4 }, (_, i) => i + 1) },
    { id: "TIT", name: "디도서", abbr: "딛", name_en: "Titus", test: "NT", category: "바울서신", total_ch: 3, total_vs: 46, chapters: Array.from({ length: 3 }, (_, i) => i + 1) },
    { id: "PHM", name: "빌레몬서", abbr: "몬", name_en: "Philemon", test: "NT", category: "바울서신", total_ch: 1, total_vs: 25, chapters: Array.from({ length: 1 }, (_, i) => i + 1) },
    { id: "HEB", name: "히브리서", abbr: "히", name_en: "Hebrews", test: "NT", category: "공동서신", total_ch: 13, total_vs: 303, chapters: Array.from({ length: 13 }, (_, i) => i + 1) },
    { id: "JAS", name: "야고보서", abbr: "약", name_en: "James", test: "NT", category: "공동서신", total_ch: 5, total_vs: 108, chapters: Array.from({ length: 5 }, (_, i) => i + 1) },
    { id: "1PE", name: "베드로전서", abbr: "벧전", name_en: "1 Peter", test: "NT", category: "공동서신", total_ch: 5, total_vs: 105, chapters: Array.from({ length: 5 }, (_, i) => i + 1) },
    { id: "2PE", name: "베드로후서", abbr: "벧후", name_en: "2 Peter", test: "NT", category: "공동서신", total_ch: 3, total_vs: 61, chapters: Array.from({ length: 3 }, (_, i) => i + 1) },
    { id: "1JN", name: "요한일서", abbr: "요일", name_en: "1 John", test: "NT", category: "공동서신", total_ch: 5, total_vs: 105, chapters: Array.from({ length: 5 }, (_, i) => i + 1) },
    { id: "2JN", name: "요한이서", abbr: "요이", name_en: "2 John", test: "NT", category: "공동서신", total_ch: 1, total_vs: 13, chapters: Array.from({ length: 1 }, (_, i) => i + 1) },
    { id: "3JN", name: "요한삼서", abbr: "요삼", name_en: "3 John", test: "NT", category: "공동서신", total_ch: 1, total_vs: 15, chapters: Array.from({ length: 1 }, (_, i) => i + 1) },
    { id: "JUD", name: "유다서", abbr: "유", name_en: "Jude", test: "NT", category: "공동서신", total_ch: 1, total_vs: 25, chapters: Array.from({ length: 1 }, (_, i) => i + 1) },
    { id: "REV", name: "요한계시록", abbr: "계", name_en: "Revelation", test: "NT", category: "예언서", total_ch: 22, total_vs: 404, chapters: Array.from({ length: 22 }, (_, i) => i + 1) },
  ],

  // 8종 주석 + 관주 메타정보
  commentary_sources: [
    { key: "crossref", name: "🔗 성경 관주 (TSK/연쇄)", desc: "성경으로 성경을 해석하는 구절별·인물별 교차 관주 망" },
    { key: "oxford", name: "옥스포드 원어성경대전", desc: "히브리어/헬라어 원어 분해, 어근, 문법, 렉시콘 강해" },
    { key: "wesley", name: "웨슬리 주석", desc: "존 웨슬리의 표준 성경 주석 (성화와 은혜 중심 해설)" },
    { key: "hokma", name: "호크마 종합주석", desc: "대표적인 구절별 역사·교리·문맥 정밀 종합 해설" },
    { key: "grand", name: "그랜드 종합주석", desc: "설교 대지 구성(I, II, III) 및 목회적 적용 주석" },
    { key: "charisma", name: "카리스마 주석", desc: "성령론, 신유, 은사 및 실천적 기도 사역 주석" },
    { key: "henry", name: "매튜 헨리 주석", desc: "영적 감동과 설교자용 통찰을 담은 청교도 고전 주석" },
    { key: "baker", name: "베이커 성경배경주석", desc: "고대 근동 및 그리스-로마 문화, 역사, 고고학 배경" },
    { key: "esv", name: "ESV 성경해설주석", desc: "최신 복음주의 성경신학 및 구속사적 강해" }
  ],

  // [인물 및 주제별 연쇄 관주 (Chain-Reference Concordance)]
  chain_references: {
    "이삭": {
      title: "인물 연쇄 관주: 이삭 (Isaac - '웃음')",
      meaning: "약속의 자녀, 순종의 번제물, 온유한 승리자",
      summary: "아브라함의 독자로서 그리스도의 순종과 십자가 제사를 예표하며, 갈라디아서에서는 성령을 따라 난 성결한 약속의 자녀를 상징함.",
      chains: [
        {
          ref: "창세기 21:3",
          book: "창세기",
          text: "아브라함이 그에게 태어난 아들 곧 사라가 자기에게 낳은 아들을 이름하여 이삭이라 하였고",
          type: "출생의 언약",
          point: "인간의 능력이 끊어진 때에 하나님의 초자연적 언약으로 태어난 약속의 자녀."
        },
        {
          ref: "창세기 22:2",
          book: "창세기",
          text: "여호와께서 이르시되 네 아들 네 사랑하는 독자 이삭을 데리고 모리아 땅으로 가서 내가 네게 일러 준 한 산 거기서 그를 번제로 드리라",
          type: "모리아산 번제",
          point: "십자가에 죽기까지 복종하신 독생자 예수 그리스도의 그림자."
        },
        {
          ref: "창세기 22:9",
          book: "창세기",
          text: "하나님이 그에게 일러 주신 곳에 이른지라 이에 아브라함이 그 곳에 제단을 쌓고 나무를 벌여 놓고 그의 아들 이삭을 결박하여 제단 나무 위에 놓고",
          type: "온전한 순종",
          point: "청년 이삭이 노인 아버지를 거역하지 않고 묵묵히 제단 위에 자신을 바친 온전한 헌신."
        },
        {
          ref: "창세기 26:12",
          book: "창세기",
          text: "이삭이 그 땅에서 농사하여 그 해에 백 배나 얻었고 여호와께서 복을 주시므로",
          type: "백 배의 축복",
          point: "흉년 중에도 하나님의 약속을 의지하여 씨를 뿌린 자에게 주시는 하나님의 절대적 채우심."
        },
        {
          ref: "창세기 26:22",
          book: "창세기",
          text: "이삭이 거기서 옮겨 다른 우물을 팠더니 그들이 다투지 아니하였으므로 그 이름을 르호봇이라 하여 이르되 이제는 여호와께서 우리를 위하여 넓게 하셨으니",
          type: "르호봇의 온유함",
          point: "우물을 빼앗겨도 다투지 않고 양보할 때 하나님께서 지경을 넓히시는 온유함의 원리."
        },
        {
          ref: "로마서 9:7-8",
          book: "로마서",
          text: "또한 아브라함의 씨가 다 그의 자녀가 아니라 오직 이삭으로부터 난 자라야 네 씨라 불리리라 하셨으니 곧 육신의 자녀가 하나님의 자녀가 아니요 오직 약속의 자녀가 씨로 여기심을 받느니라",
          type: "신약의 구속사",
          point: "혈통이 아닌 은혜의 믿음으로 구원받는 참된 성도의 모형."
        },
        {
          ref: "갈라디아서 4:28",
          book: "갈라디아서",
          text: "형제들아 너희는 이삭과 같이 약속의 자녀라",
          type: "약속의 자녀",
          point: "율법의 종(이스마엘)이 아닌 성령의 자유를 누리는 거듭난 성도의 정체성."
        },
        {
          ref: "히브리서 11:17-19",
          book: "히브리서",
          text: "아브라함은 시험을 받을 때에 믿음으로 이삭을 드렸으니... 그가 하나님이 능히 이삭을 죽은 자 가운데서 다시 살리실 줄로 생각한지라",
          type: "부활 신앙",
          point: "죽음에서 다시 받은 부활의 첫 열매를 증거함."
        }
      ]
    },

    "아브라함": {
      title: "인물 연쇄 관주: 아브라함 (Abraham)",
      meaning: "열국의 아비, 믿음의 조상, 하나님의 벗",
      summary: "갈대아 우르에서 부르심을 받아 순종함으로 복의 근원이 되었으며, 의롭다 하심의 표본이 됨.",
      chains: [
        { ref: "창세기 12:1-3", text: "너는 너의 고향과 친척과 아버지의 집을 떠나 내가 네게 보여 줄 땅으로 가라... 너는 복이 될지라", type: "소명" },
        { ref: "창세기 15:6", text: "아브람이 여호와를 믿으니 여호와께서 이를 그의 의로 여기시고", type: "이신칭의" },
        { ref: "로마서 4:3", text: "성경이 무엇을 말하느냐 아브라함이 하나님을 믿으매 그것이 그에게 의로 여겨진 바 되었느니라", type: "믿음의 조상" }
      ]
    },

    "모세": {
      title: "인물 연쇄 관주: 모세 (Moses)",
      meaning: "물에서 건져낸 자, 율법의 중보자, 하나님의 온 집에 충성된 종",
      summary: "출애굽의 지도자이자 시내산 언약의 중보자로서, 장차 오실 참 선지자 예수 그리스도를 예표함.",
      chains: [
        { ref: "출애굽기 3:5", text: "하나님이 이르시되 이리로 가까이 오지 말라 네가 선 곳은 거룩한 땅이니 네 발에서 신을 벗으라", type: "떨기나무 소명" },
        { ref: "신명기 18:15", text: "네 하나님 여호와께서 너희 가운데 네 형제 중에서 너를 위하여 나와 같은 선지자 하나를 일으키시리니 너희는 그의 말을 들을지니라", type: "메시아 예언" },
        { ref: "히브리서 3:5", text: "모세는 장래에 말할 것을 증언하기 위하여 하나님의 온 집에서 종으로서 신실하였고", type: "신실한 종" }
      ]
    }
  },

  // 장별 본문 및 절 데이터
  chapters: {
    // 창세기 2장
    "GEN_2": {
      title: "창세기 2장",
      verses: [
        {
          num: 1,
          rnkv: "천지와 만물이 다 이루어지니라.",
          krv: "천지와 만물이 다 이루어지니라",
          esv: "Thus the heavens and the earth were finished, and all the host of them.",
          orig: "וַיְכֻלּוּ הַשָּׁמַיִם וְהָאָרֶץ וְכָל־צְבָאָם׃",
          strongs: [{ code: "H3615", word: "칼라 (완성하다)" }, { code: "H6635", word: "체바 (만물, 군대)" }],
          detailed_cross_refs: [
            { ref: "시편 33:6", text: "여호와의 말씀으로 하늘이 지음이 되었으며 그 만상을 그의 입 기운으로 이루었도다.", type: "창조의 완성" },
            { ref: "느헤미야 9:6", text: "오직 주는 여호와시라 하늘과 하늘들의 하늘과 일월 성신과 땅과 땅 위의 만물과... 다 지으시고", type: "만유의 주재" },
            { ref: "요한복음 19:30", text: "예수께서 신 포도주를 받으신 후에 이르시되 다 이루었다 하시고 머리를 숙이니 영혼이 떠나가시니라.", type: "구속의 완성(테텔레스타이)" }
          ],
          commentaries: {
            oxford: {
              title: "원어 분석: וַיְכֻלּוּ(바예쿨루) 푸알(Pual) 수동태",
              body: "동사 '칼라(H3615)'의 수동태로, 만물이 흠 없이 완벽하게 하나님의 목적대로 완성되었음을 천명합니다."
            },
            wesley: {
              title: "창조의 완성과 하나님의 충만",
              body: "모든 것이 완벽하게 완성되었습니다. 하나님께서 시작하신 구속의 사역 또한 우리 안에서 온전히 이루실 것입니다."
            },
            hokma: {
              title: "만물(체바)의 질서와 조화",
              body: "군대처럼 질서정연하게 도열한 우주 만물이 하나님의 영광을 찬양합니다."
            },
            grand: {
              title: "설교 대지: 다 이루신 하나님",
              body: "I. 창조의 완결성 / II. 하나님의 세심한 섭리 / III. 성도의 안식"
            },
            charisma: {
              title: "십자가의 '다 이루었다'와 창조의 완성",
              body: "창세기 2장의 완성은 갈보리 십자가에서 주님이 선포하신 '테텔레스타이(다 이루었다)'로 이어집니다."
            },
            henry: {
              title: "완전한 질서에 대한 감사",
              body: "하나님의 손에서 나온 것은 어떤 것도 미완성이거나 부족하지 않습니다."
            },
            baker: {
              title: "안식일 신학의 서론",
              body: "노동의 피로 때문이 아니라, 완성을 축하하고 누리는 신적 안식의 선언입니다."
            },
            esv: {
              title: "창조 언약의 최종 도달점",
              body: "하나님께서 만드신 모든 피조 세계는 하나님의 거룩한 임재의 성전이 되었습니다."
            }
          }
        },
        {
          num: 2,
          rnkv: "하나님이 그가 하시던 일을 일곱째 날에 마치시니 그가 하시던 모든 일을 그치고 일곱째 날에 안식하시니라.",
          krv: "하나님의 지으시던 일이 일곱째 날이 이를 때에 마치니 그 지으시던 일이 다하므로 일곱째 날에 안식하시니라",
          esv: "And on the seventh day God finished his work that he had done, and he rested on the seventh day from all his work that he had done.",
          orig: "וַיְכַל אֱלֹהִים בַּיּוֹם הַשְּׁבִיעִי מְלַאכְתּוֹ אֲשֶׁר עָשָׂה וַיִּשְׁבֹּת בַּיּוֹם הַשְּׁבִיעִי מִכָּל־מְלַאכְתּוֹ אֲשֶׁר עָשָׂה׃",
          strongs: [{ code: "H7673", word: "샤바트 (안식하다)" }, { code: "H7637", word: "셰비이 (일곱째)" }],
          detailed_cross_refs: [
            { ref: "출애굽기 20:8-11", text: "안식일을 기억하여 거룩하게 지키라... 이는 엿새 동안에 나 여호와가 하늘과 땅과 바다와 그 가운데 모든 것을 만들고 일곱째 날에 쉬었음이라.", type: "십계명 제4계명" },
            { ref: "히브리서 4:4, 9-10", text: "제칠일에 관하여는 어딘가에 이렇게 일렀으되 하나님은 제칠일에 그의 모든 일을 쉬셨다 하였으며... 그런즉 안식할 때가 하나님의 백성에게 남아 있도다.", type: "영원한 영적 안식" },
            { ref: "마태복음 11:28", text: "수고하고 무거운 짐 진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라.", type: "그리스도 안의 안식" }
          ],
          commentaries: {
            oxford: {
              title: "원어 분석: וַיִּשְׁבֹּת(바이쉬보트) 샤바트의 신학",
              body: "<strong>샤바트(H7673)</strong>: 단순히 피로하여 쉬는 것이 아니라, 목적을 온전히 달성하여 거룩한 만족 속에 머무는 상태를 뜻합니다."
            },
            wesley: {
              title: "영혼의 참된 안식",
              body: "은혜에 이른 영혼은 자기 자신의 육신적 노력에서 벗어나 그리스도 안의 참된 영적 안식에 들어갑니다(히 4:9-10)."
            },
            hokma: {
              title: "창조 질서로서의 안식",
              body: "안식은 사람을 위한 하나님의 선물이며, 인간이 노동의 노예가 되지 않고 거룩한 교제를 회복하는 복된 장치입니다."
            },
            grand: {
              title: "설교 대지: 거룩한 안식을 회복하라",
              body: "I. 멈춤의 은혜 / II. 채우심의 복 / III. 영원한 안식을 사모함"
            },
            charisma: {
              title: "성령 안에서 누리는 평강",
              body: "세상이 줄 수 없는 하나님의 평안이 성령의 임재 안에서 우리 영혼을 채웁니다."
            },
            henry: {
              title: "안식일을 거룩히 구별하신 뜻",
              body: "하나님은 피곤하지 않으시나 우리에게 본을 보이사 영원한 안식의 표징을 삼으셨습니다."
            },
            baker: {
              title: "고대 근동의 노예 노동과 히브리 안식일의 인도주의",
              body: "주변 국가들이 계급에 따라 쉼 없이 노역을 강요당할 때, 하나님은 종과 가축까지 쉬게 하시는 거룩한 법을 세우셨습니다."
            },
            esv: {
              title: "그리스도 안에서의 안식 성취",
              body: "'수고하고 무거운 짐 진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라'(마 11:28)."
            }
          }
        },
        {
          num: 7,
          rnkv: "여호와 하나님이 땅의 흙으로 사람을 지으시고 생기를 그 코에 불어넣으시니 사람이 생령이 되니라.",
          krv: "여호와 하나님이 흙으로 사람을 지으시고 생기를 그 코에 불어 넣으시니 사람이 생령이 된지라",
          esv: "then the Lord God formed the man of dust from the ground and breathed into his nostrils the breath of life, and the man became a living creature.",
          orig: "וַיִּיצֶר יְהוָה אֱלֹהִים אֶת־הָאָדָם עָפָר מִן־הָאֲדָמָה וַיִּפַּח בְּאַפָּיו נִשְׁמַת חַיִּים וַיְהִי הָאָדָם לְנֶפֶשׁ חַיָּה׃",
          strongs: [
            { code: "H3335", word: "와이이체르 (빚으시다)" },
            { code: "H6083", word: "아파르 (티끌, 흙)" },
            { code: "H5397", word: "니쉬마트 하임 (생명의 호흡)" },
            { code: "H5315", word: "네페쉬 하야 (생령, 살아있는 존재)" }
          ],
          detailed_cross_refs: [
            {
              ref: "고린도전서 15:45",
              text: "기록된 바 첫 사람 아담은 생령이 되었다 함과 같이 마지막 아담은 살려 주는 영이 되었나니",
              type: "신약의 직접 인용 및 구속 성취",
              note: "첫 사람 아담의 생령화(창 2:7)와 마지막 아담이신 그리스도의 영적 생명 공급의 대비."
            },
            {
              ref: "고린도전서 15:47",
              text: "첫 사람은 땅에서 났으니 흙에 속한 자이거니와 둘째 사람은 하늘에서 나셨느니라",
              type: "흙과 하늘의 본질 대조",
              note: "인간의 흙된 유약성과 그리스도로 말미암는 하늘의 신령한 형상."
            },
            {
              ref: "욥기 33:4",
              text: "하나님의 영이 나를 지으셨고 전능자의 기운이 나를 살리시느니라",
              type: "생명의 주관자 하나님",
              note: "인간의 호흡과 생명 유지가 매 순간 하나님의 전능하신 기운(네샤마)에 달려 있음을 고백."
            },
            {
              ref: "전도서 12:7",
              text: "흙은 여전히 땅으로 돌아가고 영은 그것을 주신 하나님께로 돌아가기 전에 기억하라",
              type: "인간의 기원과 종말",
              note: "육신은 흙으로, 영혼은 하나님께로 돌아가는 통전적 인간론의 결론."
            },
            {
              ref: "에스겔 37:9",
              text: "또 내게 이르시되 인자야 너는 생기를 향하여 대언하라... 주 여호와께서 이같이 말씀하시기를 생기야 사방에서부터 와서 이 죽음을 당한 자에게 불어서 살아나게 하라",
              type: "마른 뼈를 살리는 생기",
              note: "에스겔 골짜기의 마른 뼈를 군대로 살려내신 성령의 생명 부흥."
            },
            {
              ref: "요한복음 20:22",
              text: "이 말씀을 하시고 그들을 향하사 숨을 내쉬며 이르시되 성령을 받으라",
              type: "부활 주님의 생기",
              note: "부활하신 예수께서 제자들에게 숨을 내쉬며 새 창조의 성령을 부어주심."
            }
          ],
          commentaries: {
            oxford: {
              title: "원어 분석: וַיִּיצֶר(와이이체르) 토기장이의 세심한 형성",
              body: "1. <strong>וַיִּיצֶר (와이이체르, H3335)</strong>: 기본형 '야차르'. 토기장이가 온 마음을 다해 진흙을 빚어 아름다운 예술품을 빚는 손길입니다.<br>2. <strong>עָפָר מִן־הָאֲדָמָה (아파르 민 하아다마)</strong>: 땅의 티끌. 인간의 육체적 기원은 지극히 겸손하고 연약합니다.<br>3. <strong>נִשְׁמַת חַ이ִּים (니쉬마트 하임, H5397)</strong>: 하나님의 직접적인 생명의 숨결. 동물과 달리 인간만이 하나님의 영적 숨결을 공유하는 유일한 언약적 존재입니다."
            },
            wesley: {
              title: "인간 영혼의 존귀함과 생명의 신비",
              body: "인간의 몸은 흙에서 비롯되었으므로 교만할 수 없으나, 인간의 영혼은 하나님의 거룩한 생기에서 왔으므로 온 천하보다 귀합니다. 그리스도의 은혜를 통해 우리는 다시금 하나님과의 생명적 교제를 회복합니다."
            },
            hokma: {
              title: "흙과 생기의 신비로운 연합",
              body: "인간은 물질계와 영계를 잇는 소우주(Microcosm)로 지어졌습니다. 육체의 정욕에 굴복하면 흙으로 돌아가나, 성령의 생기를 따르면 영원한 하나님 나라에 참여합니다."
            },
            grand: {
              title: "설교 대지: 흙에서 생령으로",
              body: "I. 인간의 낮음: 우리는 티끌에 불과하다 (겸손)<br>II. 하나님의 높이심: 코에 생기를 불어넣으심 (존귀)<br>III. 성도의 사명: 거룩한 영적 존재로 살아감"
            },
            charisma: {
              title: "오순절 성령의 바람과 생명력의 폭발",
              body: "창세기 2장의 생기는 에스겔 37장의 마른 뼈를 살린 생기요, 사도행전 2장 마가 다락방에 급하고 강한 바람처럼 임하신 성령의 실재입니다."
            },
            henry: {
              title: "질그릇에 담긴 보배",
              body: "하나님은 금이나 보석으로 인간을 만들지 않으시고 흔한 흙으로 지으셨습니다. 이는 오직 하나님께만 영광을 돌리고, 우리 속에 담긴 하나님의 숨결을 보배로 여기게 하려 하심입니다."
            },
            baker: {
              title: "메소포타미아 아트라하시스 서사시와의 차이",
              body: "바벨론 신화에서는 살해당한 반역 신의 피와 진흙을 섞어 신들의 노예로 인간을 지었으나, 창세기는 전능하신 사랑의 하나님이 인간을 친구이자 사랑받는 자녀로 친히 빚으셨음을 증거합니다."
            },
            esv: {
              title: "첫 아담과 마지막 아담(고전 15:45)",
              body: "'첫 사람 아담은 생령이 되었다 함과 같이 마지막 아담은 살려 주는 영이 되었나니'. 그리스도를 통해 우리는 영원히 썩지 아니할 생명을 덧입습니다."
            }
          }
        }
      ]
    },

    // 데살로니가전서 5장
    "1TH_5": {
      title: "데살로니가전서 5장",
      verses: [
        {
          num: 23,
          rnkv: "평강의 하나님이 친히 너희를 온전히 거룩하게 하시고 또 너희의 온 영과 혼과 몸이 우리 주 예수 그리스도께서 강림하실 때에 흠 없게 보존되기를 원하노라.",
          krv: "평강의 하나님이 친히 너희로 온전히 거룩하게 하시고 또 너희 온 영과 혼과 몸이 우리 주 예수 그리스도 강림하실 때에 흠없게 보존되기를 원하노라",
          esv: "Now may the God of peace himself sanctify you completely, and may your whole spirit and soul and body be kept blameless at the coming of our Lord Jesus Christ.",
          orig: "αὐτὸς δὲ ὁ θεὸς τῆς εἰρήνης ἁγιάσαι ὑμᾶς ὁλοτελεῖς, καὶ ὁλόκληρον ὑμῶν τὸ πνεῦμα καὶ ἡ ψυχὴ καὶ τὸ σῶμα ἀμέμπτως ἐν τῇ παρουσίᾳ τοῦ κυρίου ἡμῶν Ἰησοῦ Χριστοῦ τηρηθείη.",
          strongs: [
            { code: "G1515", word: "에이레네 (평강)" },
            { code: "G37", word: "하기아조 (거룩하게 하다)" },
            { code: "G3651", word: "홀로텔레스 (온전히)" },
            { code: "G3648", word: "홀로클레로스 (흠 없는)" },
            { code: "G3952", word: "파루시아 (강림, 재림)" }
          ],
          detailed_cross_refs: [
            { ref: "레위기 19:2", text: "너는 이스라엘 자손의 온 회중에게 말하여 이르라 너희는 거룩하라 이는 나 여호와 너희 하나님이 거룩함이니라", type: "구약 거룩의 대언약" },
            { ref: "히브리서 12:14", text: "모든 사람과 더불어 화평함과 거룩함을 따르라 이것이 없이는 아무도 주를 보지 못하리라", type: "거룩의 절대성" },
            { ref: "빌립보서 1:6", text: "너희 안에서 착한 일을 시작하신 이가 그리스도 예수의 날까지 이루실 줄을 우리는 확신하노라", type: "견인과 보존의 확신" },
            { ref: "데살로니가전서 3:13", text: "너희 마음을 굳건하게 하시고 우리 주 예수께서 그의 모든 성도와 함께 강림하실 때에 하나님 우리 아버지 앞에서 거룩함에 흠이 없게 하시기를 원하노라", type: "재림과 거룩의 연결" }
          ],
          commentaries: {
            oxford: {
              title: "원어 분석: ἁγιάσαι(하기아사이) 희구법과 ὁλοτελεῖς(홀로텔레이스)",
              body: "1. <strong>ἁγιάσαι (하기아사이, G37)</strong>: 부정과거 희구법 능동태 3인칭 단수. 사도 바울의 열렬한 목회적 축복 기도입니다. 거룩의 주체는 오직 '하나님 친히(αὐτὸς δὲ ὁ θεὸς)'이십니다.<br>2. <strong>ὁλοτελεῖς (홀로텔레이스, G3651)</strong>: '끝까지, 전체에 걸쳐 온전하게'. 영혼뿐 아니라 인격과 삶의 모든 영역에 미치는 완전한 거룩입니다."
            },
            wesley: {
              title: "온전한 성화와 은혜의 성취",
              body: "하나님께서는 우리의 어떤 한 부분만을 거룩하게 하시는 것이 아니라 우리의 전 존재를 거룩하게 하십니다. 약속하신 이는 미쁘시니 그가 또한 이루실 것입니다(24절)."
            },
            hokma: {
              title: "전인적 성결과 재림 신앙의 결합",
              body: "성결은 고립된 금욕주의가 아닙니다. 주 예수 그리스도의 다시 오심(파루시아)을 바라보며 오늘 하루의 삶 속에서 거룩함을 지키는 종말론적 윤리입니다."
            },
            grand: {
              title: "설교 대지: 온전한 거룩을 사모하라",
              body: "I. 거룩의 근원: 평강의 하나님 친히 이루심<br>II. 거룩의 범위: 영과 혼과 몸의 전인적 성별<br>III. 거룩의 목표: 주님 다시 오실 때까지 흠 없이 보존됨"
            },
            charisma: {
              title: "성령의 불세례와 내면적 정결",
              body: "인간의 결심으로는 육신의 정욕을 이길 수 없습니다. 오직 보혜사 성령의 충만한 임재를 사모할 때 온전한 권능이 나타납니다."
            },
            henry: {
              title: "평강의 하나님께서 주시는 거룩",
              body: "하나님은 먼저 그리스도의 피로 우리와 화목하여 '평강의 하나님'이 되신 후에, 우리를 거룩하게 빚어가십니다."
            },
            baker: {
              title: "데살로니가 도시의 우상 숭배와 성도의 구별됨",
              body: "음란한 우상 숭배가 만연하던 항구도시 데살로니가에서, 바울은 성도들에게 세상과 구별된 성결한 몸의 순결을 강력히 권고합니다."
            },
            esv: {
              title: "신실하신 언약의 보증(살전 5:24)",
              body: "성도의 견인은 인간의 의지가 아닌 부르신 하나님의 신실하심(Fidelity)에 기초합니다."
            }
          }
        }
      ]
    },

    // 요한복음 3장
    "JHN_3": {
      title: "요한복음 3장",
      verses: [
        {
          num: 3,
          rnkv: "예수께서 대답하여 이르시되 진실로 진실로 네게 이르노니 사람이 거듭나지 아니하면 하나님의 나라를 볼 수 없느니라.",
          krv: "예수께서 대답하여 가라사대 진실로 진실로 네게 이르노니 사람이 거듭나지 아니하면 하나님 나라를 볼수 없느니라",
          esv: "Jesus answered him, 'Truly, truly, I say to you, unless one is born again he cannot see the kingdom of God.'",
          orig: "ἀπεκρίθη Ἰησοῦς καὶ εἶπεν αὐτῷ· ἀμὴν ἀμὴν λέγω σοι, ἐὰν μή τις γεννηθῇ ἄνωθεν, οὐ δύναται ἰδεῖν τὴν βασιлеίαν τοῦ θεοῦ.",
          strongs: [{ code: "G509", word: "아노텐 (위로부터)" }, { code: "G1080", word: "겐나오 (태어나다)" }],
          detailed_cross_refs: [
            { ref: "고린도후서 5:17", text: "그런즉 누구든지 그리스도 안에 있으면 새로운 피조물이라 이전 것은 지나갔으니 보라 새 것이 되었도다", type: "새로운 피조물" },
            { ref: "베드로전서 1:23", text: "너희가 거듭난 것은 썩어질 씨로 된 것이 아니요 썩지 아니할 씨로 된 것이니 살아 있고 항상 있는 하나님의 말씀으로 되었느니라", type: "말씀으로 거듭남" },
            { ref: "디도서 3:5", text: "우리를 구원하시되 우리가 행한 바 의로운 행위로 말미암지 아니하고 오직 그의 긍휼하심을 따라 중생의 씻음과 성령의 새롭게 하심으로 하셨나니", type: "중생의 씻음" }
          ],
          commentaries: {
            oxford: {
              title: "원어 분석: ἄνωθεν(아노텐)의 이중적 의미",
              body: "<strong>ἄνωθεν(아노텐, G509)</strong>: 1) '다시(again)', 2) '위로부터(from above)'. 중생은 인간이 다시 노력하는 것이 아니라, 하늘 보좌 위로부터 성령 하나님에 의해 새롭게 창조되는 초자연적 출생입니다."
            },
            wesley: {
              title: "구원의 좁은 문: 거듭남",
              body: "거듭남은 하나님 나라에 들어가는 필수적 문입니다. 아무리 고결한 율법주의자나 도덕가(니고데모)일지라도 성령의 은혜 없이는 결코 구원에 이를 수 없습니다."
            },
            hokma: {
              title: "종교적 전통의 한계와 성령의 새 생명",
              body: "이스라엘의 선생이었던 니고데모조차 알지 못했던 복음의 비밀은 혈통이나 육정이 아닌 오직 성령으로 말미암는 근본적 영적 탄생입니다."
            },
            grand: {
              title: "설교 대지: 사람이 거듭나야 하는 이유",
              body: "I. 종교적 열심의 무력함 / II. 위로부터 임하는 거듭남의 은총 / III. 하나님 나라를 보는 영적인 눈"
            },
            charisma: {
              title: "영적 신생과 성령의 능력",
              body: "거듭남은 사탄의 자녀에서 하나님의 자녀로 신분이 이동하는 기적입니다."
            },
            henry: {
              title: "참된 신앙의 시발점",
              body: "나무가 좋지 못하면 열매가 좋을 수 없습니다. 외적인 행동의 수선이 아니라 마음의 본질이 변화되어야 합니다."
            },
            baker: {
              title: "유대교의 개종자 세례(Proselyte Baptism)와 니고데모의 충격",
              body: "유대인들은 이방인만이 거듭나야 한다고 믿었으나, 예수님은 유대인 정통 지도자라도 새로 태어나야 함을 선언하셨습니다."
            },
            esv: {
              title: "구속사의 새 언약 성취(겔 36:26)",
              body: "'새 영을 너희 속에 두고 새 마음을 너희에게 주되'. 에스겔의 새 언약 약속이 그리스도 안에서 성취됩니다."
            }
          }
        }
      ]
    },

    // 이사야 53장
    "ISA_53": {
      title: "이사야 53장",
      verses: [
        {
          num: 5,
          rnkv: "그가 찔림은 우리의 허물 때문이요 그가 상함은 우리의 죄악 때문이라 그가 징계를 받으므로 우리는 평화를 누리고 그가 채찍에 맞으므로 우리는 나음을 받았도다.",
          krv: "그가 찔림은 우리의 허물을 인함이요 그가 상함은 우리의 죄악을 인함이라 그가 징계를 받음으로 우리가 평화를 누리고 그가 채찍에 맞음으로 우리가 나음을 입었도다",
          esv: "But he was pierced for our transgressions; he was crushed for our iniquities; upon him was the chastisement that brought us peace, and with his wounds we are healed.",
          orig: "וְהוּא מְחֹלָל מִפְּשָׁעֵנוּ מְדֻכָּא מֵעֲו‍ֹנֹתֵינוּ מוּסַר שְׁלוֹמֵנוּ עָלָיו וּבַחֲבֻרָתוֹ נִרְפָּא־לָנוּ׃",
          strongs: [{ code: "H2490", word: "할랄 (찔리다)" }, { code: "H1792", word: "다카 (상하다)" }, { code: "H7965", word: "샬롬 (평화)" }, { code: "H7495", word: "라파 (치유하다)" }],
          detailed_cross_refs: [
            { ref: "베드로전서 2:24", text: "친히 나무에 달려 그 몸으로 우리 죄를 담당하셨으니 이는 우리로 죄에 대하여 죽고 의에 대하여 살게 하려 하심이라 그가 채찍에 맞음으로 너희는 나음을 얻었나니", type: "신약의 직접 인용 및 성취" },
            { ref: "마태복음 8:17", text: "이는 선지자 이사야를 통하여 하신 말씀에 우리의 연약한 것을 친히 담당하시고 병을 짊어지셨도다 함을 이루려 하심이더라", type: "예수님의 질병 치유 사역" },
            { ref: "출애굽기 15:26", text: "나는 너희를 치료하는 여호와임이라 (여호와 라파)", type: "치료자 여호와의 언약" },
            { ref: "야고보서 5:14-15", text: "너희 중에 병든 자가 있느냐 그는 교회의 장로들을 청할 것이요... 믿음의 기도는 병든 자를 구원하리니 주께서 그를 일으키시리라", type: "치유의 실천과 기도" }
          ],
          commentaries: {
            oxford: {
              title: "원어 분석: נִרְפָּא־לָנוּ(니르파 라누) 니팔 완료의 확증",
              body: "<strong>라파(H7495)</strong>의 수동 완료형. 우리의 치유는 불확실한 미래의 가능성이 아니라, 고난받는 종 예수 그리스도의 십자가 대속으로 이미 확정된 객관적 은혜의 실재입니다."
            },
            wesley: {
              title: "대속적 고난과 전인적 회복",
              body: "예수 그리스도의 속죄는 죄 사함뿐 아니라 인간의 연약한 육체 질병의 치유까지 포괄합니다(마 8:17). 우리는 기도할 때 의사를 존중하되, 궁극적인 치료자이신 하나님을 온전히 신뢰해야 합니다."
            },
            hokma: {
              title: "대속적 고난의 4대 영역",
              body: "허물에 대한 찔림, 죄악에 대한 상함, 평화를 위한 징계, 치유를 위한 채찍. 영과 혼과 육의 전인적 구속이 완벽히 계시됩니다."
            },
            grand: {
              title: "설교 대지: 채찍에 맞으신 예수님",
              body: "I. 십자가의 원인: 우리의 허물과 죄악<br>II. 십자가의 열매: 샬롬의 평화와 육체의 치유<br>III. 성도의 믿음: 믿음의 기도로 치유를 선포함"
            },
            charisma: {
              title: "믿음의 안수 기도와 기름 부으심의 능력",
              body: "야고보서 5:14-15 말씀처럼 교회의 장로들을 청하여 주의 이름으로 기름을 바르며 기도할 때, 주께서 병든 자를 일으키시는 역사가 오늘날도 동일하게 일어납니다."
            },
            henry: {
              title: "고난받는 어린 양의 희생",
              body: "우리가 맞아야 할 진노의 채찍을 주님이 대신 맞으셨으니, 성도는 이제 질병과 죄책감의 두려움에서 벗어나 주님의 품에 안겨야 합니다."
            },
            baker: {
              title: "고대 근동의 저주와 언약적 치유자 하나님",
              body: "이방 종교에서 질병은 악령의 변덕으로 여겨졌으나, 성경은 하나님과의 언약 회복과 메시아의 고난을 통한 거룩한 치유의 길을 제시합니다."
            },
            esv: {
              title: "마태복음 8:17과 베드로전서 2:24의 신약적 성취",
              body: "사도 베드로는 이 본문을 인용하며 '그가 채찍에 맞음으로 너희는 나음을 얻었나니'라고 과거 완료로 선언합니다."
            }
          }
        }
      ]
    },

    // 데살로니가전서 4장
    "1TH_4": {
      title: "데살로니가전서 4장",
      verses: [
        {
          num: 16,
          rnkv: "주께서 호령과 천사장의 소리와 하나님의 나팔 소리로 친히 하늘로부터 강림하시리니 그리스도 안에서 죽은 자들이 먼저 일어나고",
          krv: "주께서 호령과 천사장의 소리와 하나님의 나팔로 친히 하늘로 좇아 강림하시리니 그리스도 안에서 죽은 자들이 먼저 일어나고",
          esv: "For the Lord himself will descend from heaven with a cry of command, with the voice of an archangel, and with the sound of the trumpet of God. And the dead in Christ will rise first.",
          orig: "ὅτι αὐτὸς ὁ κύριος ἐν κελεύσματι, ἐν φωνῇ ἀρχαγγέλου καὶ ἐν σάλπιγγι θεοῦ, καταβήσεται ἀπ’ οὐρανοῦ, καὶ οἱ νεκροὶ ἐν Χριστῷ ἀναστήσονται πρῶτον,",
          strongs: [{ code: "G2752", word: "켈레우스마 (호령)" }, { code: "G4536", word: "살핑크스 (나팔)" }, { code: "G2597", word: "카타바이노 (강림하다)" }],
          detailed_cross_refs: [
            { ref: "고린도전서 15:51-52", text: "보라 내가 너희에게 비밀을 말하노니 우리가 다 잠잘 것이 아니요 마지막 나팔에 순식간에 홀연히 다 변화되리니 나팔 소리가 나매 죽은 자들이 썩지 아니할 것으로 다시 살아나고", type: "마지막 나팔과 부활" },
            { ref: "사도행전 1:11", text: "이르되 갈릴리 사람들아 어찌하여 서서 하늘을 쳐다보느냐 너희 가운데서 하늘로 올려지신 이 예수는 하늘로 가심을 본 그대로 오시리라 하였느니라", type: "재림의 확실성" },
            { ref: "마태복음 24:30-31", text: "그 때에 인자의 징조가 하늘에서 보이겠고... 그들이 인자가 구름을 타고 능력과 큰 영광으로 오는 것을 보리라 그가 큰 나팔소리와 함께 천사들을 보내리니", type: "인자의 영광스러운 강림" }
          ],
          commentaries: {
            oxford: {
              title: "원어 분석: ἐν κελεύσματι(엔 켈레우스마티) 군대 사령관의 명령",
              body: "<strong>κέλευсма (켈레우스마, G2752)</strong>: 군대 지휘관이 전군에 돌격을 명하는 우렁찬 신호입니다. 만유의 주재이신 예수님의 재림은 온 우주에 울려 퍼지는 승리의 호령입니다."
            },
            wesley: {
              title: "주의 다시 오심과 영화로운 소망",
              body: "우리의 거룩한 삶은 주의 다시 오심을 향한 준비입니다. 주께서 친히 하늘로부터 내려오실 때, 성도들은 공중에서 주님을 뵈오며 영원한 영화(Glorification)의 몸을 입게 됩니다."
            },
            hokma: {
              title: "3대 초자연적 음성과 첫째 부활의 영광",
              body: "주의 호령, 천사장의 소리, 하나님의 나팔. 무덤 속에 갇혀 있던 성도들의 육신이 썩지 아니할 신령한 몸으로 먼저 부활합니다."
            },
            grand: {
              title: "설교 대지: 다시 오시는 만왕의 왕",
              body: "I. 재림의 확실성 / II. 재림의 장엄함 / III. 성도의 부활"
            },
            charisma: {
              title: "마라나타 영성과 종말론적 깨어있음",
              body: "성령의 사람은 언제나 '아멘 주 예수여 오시옵소서'를 고백하며 기름을 준비한 슬기로운 처녀처럼 깨어 기도합니다."
            },
            henry: {
              title: "슬픔을 이기는 부활의 소망",
              body: "먼저 떠나보낸 성도들의 무덤 앞에서 우리는 절망하지 않습니다. 주님의 나팔 소리가 울릴 때 그들이 가장 먼저 영광 중에 일어날 것이기 때문입니다."
            },
            baker: {
              title: "로마 군대의 나팔(Tuba) 신호와 하나님의 최후 진군",
              body: "로마 군단이 진군할 때 나팔을 불어 대열을 정비했듯, 하나님의 나팔은 흩어진 온 땅의 성도들을 영원한 승리의 군대로 소집하는 거룩한 신호입니다."
            },
            esv: {
              title: "사도행전 1:11의 약속 성취",
              body: "'너희 가운데서 하늘로 올려지신 이 예수는 하늘로 가심을 본 그대로 오시리라 하였느니라'."
            }
          }
        },
        {
          num: 17,
          rnkv: "그 후에 우리 살아 남은 자들도 그들과 함께 구름 속으로 끌어 올려 공중에서 주를 영접하게 하시리니 그리하여 우리가 항상 주와 함께 있으리라.",
          krv: "그 후에 우리 살아 남은 자도 저희와 함께 구름 속으로 끌어 올려 공중에서 주를 영접하게 하시리니 그리하여 우리가 항상 주와 함께 있으리라",
          esv: "Then we who are alive, who are left, will be caught up together with them in the clouds to meet the Lord in the air, and so we will always be with the Lord.",
          orig: "ἔπειτα ἡμεῖς οἱ ζῶντες οἱ περιλειπόμενοι ἅμα σὺν αὐτοῖς ἁρπαγησόμεθα ἐν νεφέλαις εἰς ἀπάντησιν τοῦ κυρίου εἰς ἀέρα· καὶ οὕτως πάντοτε σὺν κυρίῳ ἐσόμεθα.",
          strongs: [{ code: "G726", word: "하르파조 (끌어올리다, 휴거)" }, { code: "G529", word: "아판테시스 (영접함)" }],
          detailed_cross_refs: [
            { ref: "요한복음 14:3", text: "가서 너희를 위하여 거처를 예비하면 내가 다시 와서 너희를 내게로 영접하여 나 있는 곳에 너희도 있게 하리라", type: "주님의 친밀한 영접 약속" },
            { ref: "요한계시록 11:12", text: "하늘로부터 큰 음성이 있어 이리로 올라오라 함을 그들이 듣고 구름을 타고 하늘로 올라가니 그들의 원수들도 구경하더라", type: "구름 속으로 들림받음" }
          ],
          commentaries: {
            oxford: {
              title: "원어 분석: ἁρπαγησόμεθα(하르파게소메타) 강력한 신적 휴거",
              body: "<strong>ἁρπάזω (하르파조, G726)</strong>: '강탈하듯 번개같이 낚아채 끌어올리다'(라틴어 Rapio -> 휴거 Rapture). 하나님의 전능하신 성령의 인력에 의해 공중으로 끌어올려지는 신비입니다."
            },
            wesley: {
              title: "영원한 안식과 주와의 온전한 연합",
              body: "'그리하여 우리가 항상 주와 함께 있으리라.' 이보다 더 크고 복된 위로는 없습니다. 이 세상의 모든 눈물과 사역의 고단함이 끝나고 영원토록 주님을 찬양하는 영광의 아침입니다."
            },
            hokma: {
              title: "공중 영접(아판테시스)의 환희",
              body: "왕을 맞이하기 위해 성 밖으로 나아가는 사절단처럼, 성도들은 구름 속으로 들림 받아 하늘 군왕을 영접하며 찬양의 행렬에 동참합니다."
            },
            grand: {
              title: "설교 대지: 항상 주와 함께 있으리라",
              body: "I. 승리의 만남 / II. 영원한 연합 / III. 오늘의 위로"
            },
            charisma: {
              title: "영화로운 변화와 거룩한 신부의 단장",
              body: "순식간에 썩을 육신이 신령한 몸으로 변화되는 휴거의 영광을 바라보며, 신랑 예수님을 맞이할 거룩한 기름 준비에 힘써야 합니다."
            },
            henry: {
              title: "성도의 궁극적 축복",
              body: "천국이 천국인 이유는 황금길 때문이 아니라, 우리 영혼이 사모하는 '주 예수님과 항상 함께 있기 때문'입니다."
            },
            baker: {
              title: "로마 제국의 아판테시스(Apantesis) 개선 행진",
              body: "황제의 입성을 환영하기 위해 시민들이 성 밖으로 달려 나가 마중한 뒤 환호하며 성으로 개선하던 역사적 의전 풍습의 영적 차용입니다."
            },
            esv: {
              title: "살전 4:18의 목회적 적용",
              body: "'그러므로 이러한 말로 서로 위로하라'. 재림의 교리는 성도들에게 목회적 최고의 위로입니다."
            }
          }
        }
      ]
    }
  }
};
