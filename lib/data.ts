import type {
  AnalysisPost,
  BaccaratTable,
  CommunityPost,
  Match,
  MiniGame,
  SlotGame
} from "./types";

export const navItems = [
  ["보증업체", "/safety"],
  ["커뮤니티", "/humor"],
  ["라이브스코어", "/score"],
  ["종합분석", "/sport"],
  ["슬롯체험", "/slots"],
  ["포인트 적립", "/point-rules"],
  ["광고 문의", "/notice"]
] as const;

export const notices = [
  {
    id: "notice-1",
    title: "민트아레나 베타 오픈 및 무료 분석 콘텐츠 운영 안내",
    body: "모든 슬롯과 미니게임 콘텐츠는 무료 체험 및 분석 정보로만 제공되며 현금 베팅, 환전, 입출금 기능은 운영하지 않습니다.",
    createdAt: "2026-07-31"
  },
  {
    id: "notice-2",
    title: "이미지 게시판 업로드 정책 업데이트",
    body: "불법 촬영물, 미성년자 유해 콘텐츠, 저작권 침해 자료는 즉시 제한됩니다.",
    createdAt: "2026-07-30"
  }
];

export const matches: Match[] = [
  { id: "m1", sport: "축구", league: "K리그1", status: "진행중", kickoff: "20:00", home: "서울", away: "울산", score: "1 - 1" },
  { id: "m2", sport: "야구", league: "KBO", status: "진행중", kickoff: "19:30", home: "LG", away: "삼성", score: "4 - 2" },
  { id: "m3", sport: "농구", league: "NBA 서머", status: "대기중", kickoff: "22:10", home: "LA", away: "덴버", score: "0 - 0" },
  { id: "m4", sport: "배구", league: "V리그 컵", status: "종료", kickoff: "17:00", home: "현대", away: "대한", score: "3 - 1" },
  { id: "m5", sport: "e스포츠", league: "LCK", status: "대기중", kickoff: "21:00", home: "T1", away: "GEN", score: "0 - 0" },
  { id: "m6", sport: "테니스", league: "ATP 500", status: "진행중", kickoff: "18:40", home: "권순우", away: "M. 리", score: "1 - 0" },
  { id: "m7", sport: "아이스하키", league: "NHL 프리", status: "종료", kickoff: "14:20", home: "캡스", away: "레인저스", score: "2 - 4" }
];

export const analysisPosts: AnalysisPost[] = [
  {
    id: "a1",
    slug: "seoul-ulsan-press",
    sport: "축구",
    league: "K리그1",
    kickoff: "오늘 20:00",
    home: "서울",
    away: "울산",
    comments: 18,
    title: "서울 vs 울산, 전방 압박 강도와 후반 교체 타이밍",
    summary: "양 팀의 최근 5경기 전환 속도와 측면 크로스 허용률을 기준으로 흐름을 정리했습니다."
  },
  {
    id: "a2",
    slug: "kbo-bullpen-index",
    sport: "야구",
    league: "KBO",
    kickoff: "오늘 19:30",
    home: "LG",
    away: "삼성",
    comments: 11,
    title: "불펜 소모 지수로 보는 LG-삼성 후반 변수",
    summary: "선발 이닝 기대치와 최근 불펜 등판 간격을 비교한 프리뷰입니다."
  },
  {
    id: "a3",
    slug: "lck-draft-balance",
    sport: "e스포츠",
    league: "LCK",
    kickoff: "오늘 21:00",
    home: "T1",
    away: "GEN",
    comments: 26,
    title: "상체 주도권이 열쇠인 LCK 빅매치 밴픽 포인트",
    summary: "초반 오브젝트 교전과 사이드 운영에서 승부가 갈릴 가능성이 큽니다."
  },
  {
    id: "a4",
    slug: "atp-return-depth",
    sport: "테니스",
    league: "ATP",
    kickoff: "내일 01:10",
    home: "권순우",
    away: "M. 리",
    comments: 7,
    title: "리턴 깊이와 세컨드 서브 공략률 체크",
    summary: "하드코트 랠리 유지력과 브레이크 포인트 전환율을 함께 봅니다."
  }
];

export const slotGames: SlotGame[] = [
  { code: "gates-lite", name: "게이트 라이트", vendor: "프라그마틱", rtp: "96.50%", volatility: "높음", maxWin: "5,000x", color: "#38f5a8" },
  { code: "moon-farm", name: "문 팜", vendor: "플레이앤고", rtp: "96.20%", volatility: "중간", maxWin: "4,200x", color: "#6ea8ff" },
  { code: "spice-trail", name: "스파이스 트레일", vendor: "하바네로", rtp: "96.01%", volatility: "중간", maxWin: "3,000x", color: "#f6d65d" },
  { code: "neon-carp", name: "네온 카프", vendor: "CQ9", rtp: "95.83%", volatility: "낮음", maxWin: "1,800x", color: "#ff5f72" },
  { code: "candy-lab", name: "캔디 랩", vendor: "부운고", rtp: "96.70%", volatility: "높음", maxWin: "6,000x", color: "#b9f56a" },
  { code: "void-run", name: "보이드 런", vendor: "노리밋시티", rtp: "96.08%", volatility: "매우 높음", maxWin: "10,000x", color: "#9d7cff" },
  { code: "tiger-score", name: "타이거 스코어", vendor: "프라그마틱", rtp: "96.32%", volatility: "중간", maxWin: "2,500x", color: "#ff9f43" },
  { code: "harbor-77", name: "하버 77", vendor: "플레이앤고", rtp: "95.94%", volatility: "높음", maxWin: "4,700x", color: "#2dd4bf" },
  { code: "ruby-signal", name: "루비 시그널", vendor: "하바네로", rtp: "96.44%", volatility: "낮음", maxWin: "1,500x", color: "#fb7185" },
  { code: "matrix-k", name: "매트릭스 K", vendor: "CQ9", rtp: "96.12%", volatility: "중간", maxWin: "3,300x", color: "#60a5fa" }
];

export const baccaratTables: BaccaratTable[] = Array.from({ length: 36 }, (_, index) => {
  const seed = index + 1;
  const results = Array.from({ length: 28 }, (_, i) => (["P", "B", "T"] as const)[(seed + i + (i % 5 === 0 ? 2 : 0)) % 3]);
  const p = results.filter((item) => item === "P").length;
  const b = results.filter((item) => item === "B").length;
  const t = results.filter((item) => item === "T").length;
  return {
    id: `bt-${seed}`,
    name: `민트 테이블 ${String(seed).padStart(2, "0")}`,
    updatedAgo: `${(seed % 9) + 2}초 전`,
    results,
    ratio: {
      player: Math.round((p / results.length) * 100),
      banker: Math.round((b / results.length) * 100),
      tie: Math.round((t / results.length) * 100)
    }
  };
});

export const miniGames: MiniGame[] = [
  { id: "powerball", name: "파워볼", family: "숫자형", remainSeconds: 76, recent: ["홀", "언더", "짝", "오버"], systemPick: "홀 + 언더", publicPick: "짝", streak: 4 },
  { id: "ladder", name: "사다리", family: "방향형", remainSeconds: 118, recent: ["좌", "우", "좌", "좌"], systemPick: "좌", publicPick: "우", streak: 2 },
  { id: "keno", name: "키노", family: "숫자형", remainSeconds: 205, recent: ["대", "소", "대", "대"], systemPick: "대", publicPick: "대", streak: 5 },
  { id: "eos", name: "EOS", family: "코인 계열", remainSeconds: 44, recent: ["상승", "하락", "상승"], systemPick: "상승", publicPick: "하락", streak: 3 },
  { id: "donghaeng", name: "동행", family: "회차형", remainSeconds: 312, recent: ["A", "B", "B", "A"], systemPick: "B", publicPick: "A", streak: 1 },
  { id: "coinx", name: "코인X", family: "코인 계열", remainSeconds: 91, recent: ["롱", "롱", "숏"], systemPick: "롱", publicPick: "롱", streak: 6 }
];

export const communityPosts: CommunityPost[] = [
  { id: "h1", category: "humor", title: "야근 중 라이브스코어 켰다가 팀장님도 같이 봄", views: 1860, comments: 32, createdAt: "5분 전", thumb: "M1" },
  { id: "h2", category: "humor", title: "해설진 멘트가 현실 친구보다 더 매운 날", views: 990, comments: 14, createdAt: "18분 전", thumb: "M2" },
  { id: "h3", category: "humor", title: "축구장 전광판에 잡힌 레전드 표정", views: 2250, comments: 45, createdAt: "31분 전", thumb: "M3" },
  { id: "g1", category: "gif", title: "골키퍼 반응속도 체감 GIF", views: 1380, comments: 19, createdAt: "7분 전", thumb: "G1" },
  { id: "g2", category: "gif", title: "농구 마지막 3초 역전 장면", views: 3420, comments: 66, createdAt: "40분 전", thumb: "G2" },
  { id: "g3", category: "gif", title: "슬롯 데모에서 본 특이한 연출", views: 870, comments: 8, createdAt: "1시간 전", thumb: "G3" },
  { id: "w1", category: "warning", title: "이미지 게시판 운영 정책과 신고 기준 안내", views: 744, comments: 6, createdAt: "12분 전", thumb: "I1" },
  { id: "w2", category: "warning", title: "경기장 직찍 모음: 저작권 허용 범위만", views: 1320, comments: 22, createdAt: "55분 전", thumb: "I2" },
  { id: "w3", category: "warning", title: "오늘의 이슈 이미지 요약", views: 2104, comments: 37, createdAt: "2시간 전", thumb: "I3" }
];

export const pointFeed = [
  { user: "mint77", action: "출석 체크", points: 100, at: "방금" },
  { user: "score9", action: "분석글 추천", points: 15, at: "1분 전" },
  { user: "greenpick", action: "예측 적중", points: 300, at: "3분 전" },
  { user: "gifmaster", action: "댓글 작성", points: 20, at: "4분 전" },
  { user: "safezone", action: "신고 도움", points: 50, at: "8분 전" }
];

export const safetyPartners = [
  { name: "그린쉴드", deposit: "예치 완료", status: "정상", description: "커뮤니티 검증 기준을 통과한 스포츠 정보 제휴사입니다." },
  { name: "스코어랩", deposit: "예치 완료", status: "심사중", description: "라이브 데이터 품질과 응답 속도를 검수 중입니다." },
  { name: "민트브릿지", deposit: "미예치", status: "문의 가능", description: "광고와 콘텐츠 제휴 입점 상담을 받고 있습니다." }
];

export const pointRules = [
  ["출석", "매일 1회", 100],
  ["댓글", "정상 댓글 1개", 20],
  ["추천 받음", "게시글 추천 1회", 15],
  ["예측 참여", "무료 분석 예측 제출", 30],
  ["예측 적중", "결과 확인 후 지급", 300],
  ["응원 활동", "팀 응원 게시글 참여", 50]
] as const;
