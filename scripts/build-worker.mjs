import { mkdir, writeFile } from "node:fs/promises";

const outDir = new URL("../dist/server/", import.meta.url);

const worker = String.raw`
const matches = [
  { id: "m1", sport: "축구", league: "K리그1", status: "진행중", kickoff: "20:00", home: "서울", away: "울산", score: "1 - 1" },
  { id: "m2", sport: "야구", league: "KBO", status: "진행중", kickoff: "19:30", home: "LG", away: "삼성", score: "4 - 2" },
  { id: "m3", sport: "농구", league: "NBA 서머", status: "대기중", kickoff: "22:10", home: "LA", away: "덴버", score: "0 - 0" },
  { id: "m4", sport: "배구", league: "V리그 컵", status: "종료", kickoff: "17:00", home: "현대", away: "대한", score: "3 - 1" },
  { id: "m5", sport: "e스포츠", league: "LCK", status: "대기중", kickoff: "21:00", home: "T1", away: "GEN", score: "0 - 0" },
  { id: "m6", sport: "테니스", league: "ATP 500", status: "진행중", kickoff: "18:40", home: "권순우", away: "M. 리", score: "1 - 0" }
];

const tables = Array.from({ length: 36 }, (_, index) => {
  const results = Array.from({ length: 28 }, (_, i) => ["P", "B", "T"][(index + i + (i % 5 === 0 ? 2 : 0)) % 3]);
  const total = results.length;
  return {
    id: "bt-" + (index + 1),
    name: "민트 테이블 " + String(index + 1).padStart(2, "0"),
    updatedAgo: ((index % 8) + 1) + "초 전",
    results,
    ratio: {
      player: Math.round(results.filter((item) => item === "P").length / total * 100),
      banker: Math.round(results.filter((item) => item === "B").length / total * 100),
      tie: Math.round(results.filter((item) => item === "T").length / total * 100)
    }
  };
});

const games = [
  { id: "powerball", name: "파워볼", family: "숫자형", remainSeconds: 76, recent: ["홀", "언더", "짝", "오버"], systemPick: "홀 + 언더", publicPick: "짝", streak: 4 },
  { id: "ladder", name: "사다리", family: "방향형", remainSeconds: 118, recent: ["좌", "우", "좌", "좌"], systemPick: "좌", publicPick: "우", streak: 2 },
  { id: "keno", name: "키노", family: "숫자형", remainSeconds: 205, recent: ["대", "소", "대", "대"], systemPick: "대", publicPick: "대", streak: 5 }
];

const feed = [
  { user: "mint77", action: "출석 체크", points: 100, at: "방금" },
  { user: "score9", action: "분석글 추천", points: 15, at: "1분 전" },
  { user: "greenpick", action: "예측 적중", points: 300, at: "3분 전" }
];

const html = \`<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>민트아레나</title>
  <meta name="description" content="라이브스코어, 분석글, 무료체험, 커뮤니티 포털" />
  <style>
    :root{--bg:#050706;--panel:#0b1110;--line:rgba(173,255,214,.13);--mint:#38f5a8;--muted:#94a7a0}
    *{box-sizing:border-box}body{margin:0;background:radial-gradient(circle at top left,rgba(56,245,168,.12),transparent 30rem),var(--bg);color:#edf7f2;font-family:Arial,"Noto Sans KR",sans-serif}a{color:inherit;text-decoration:none}
    header{position:sticky;top:0;background:rgba(5,7,6,.92);border-bottom:1px solid #ffffff18;backdrop-filter:blur(14px);z-index:10}.wrap{max-width:1200px;margin:0 auto;padding:16px}.head{display:flex;gap:16px;align-items:center}.logo{display:flex;align-items:center;gap:10px;font-weight:900;font-size:20px}.mark{display:grid;place-items:center;width:36px;height:36px;border-radius:8px;background:var(--mint);color:#000}.nav{display:flex;gap:8px;overflow:auto;margin-left:auto}.nav a,.btn{border-radius:6px;background:#ffffff0a;padding:10px 12px;color:var(--muted);font-size:14px}.btn.primary{background:var(--mint);color:#000;font-weight:900}
    main{max-width:1200px;margin:0 auto;padding:20px 16px;display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:20px}.grid{display:grid;gap:16px}.two{grid-template-columns:1fr 1fr}.three{grid-template-columns:repeat(3,1fr)}.card{background:linear-gradient(180deg,#111918,#080c0b);border:1px solid var(--line);border-radius:8px;padding:18px;box-shadow:0 20px 70px #0005}.soft{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:14px}h1,h2,h3,p{margin:0}h1{font-size:28px}h2{font-size:18px;margin-bottom:14px}.muted{color:var(--muted);font-size:14px}.mint{color:var(--mint)}.row{display:flex;justify-content:space-between;gap:12px;align-items:center}.score{font-family:monospace;background:#0005;border-radius:5px;padding:6px 12px}.badge{border-radius:999px;padding:5px 8px;background:#38f5a824;color:var(--mint);font-size:12px}.slot{display:grid;grid-template-columns:72px 1fr;gap:12px}.thumb{display:grid;place-items:center;aspect-ratio:1;border-radius:7px;background:var(--mint);color:#000;font-weight:900}.road{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}.cell{display:grid;place-items:center;aspect-ratio:1;border-radius:4px;border:1px solid #ffffff22;font-size:12px;font-weight:900}.p{color:#93c5fd;background:#60a5fa22}.b{color:#fda4af;background:#fb718522}.t{color:#86efac;background:#4ade8022}.side{display:grid;gap:16px}
    @media(max-width:900px){main{grid-template-columns:1fr}.two,.three{grid-template-columns:1fr}.head{align-items:flex-start;flex-direction:column}.nav{margin-left:0;width:100%}}
  </style>
</head>
<body>
  <header><div class="wrap head"><a class="logo" href="/"><span class="mark">M</span>민트아레나</a><nav class="nav"><a href="/score">라이브스코어</a><a href="/sport">종합분석</a><a href="/baccarat">바카라</a><a href="/slots">슬롯체험</a><a href="/admin">관리자</a><a class="btn primary" href="/mypage">회원가입</a></nav></div></header>
  <main>
    <section class="grid">
      <article class="card"><p class="mint">공지</p><h1>민트아레나 베타 오픈 및 무료 분석 콘텐츠 운영 안내</h1><p class="muted">현금 베팅, 환전, 입출금 기능 없이 무료 분석과 내부 포인트 리워드만 제공합니다.</p></article>
      <section class="grid two"><article class="card"><h2>라이브스코어</h2><div id="scores" class="grid"></div></article><article class="card"><h2>스포츠분석</h2><div class="grid"><div class="soft"><h3>서울 vs 울산, 전방 압박 강도</h3><p class="muted">댓글 18 · 오늘 20:00</p></div><div class="soft"><h3>불펜 소모 지수로 보는 KBO 후반 변수</h3><p class="muted">댓글 11 · 오늘 19:30</p></div><div class="soft"><h3>LCK 빅매치 밴픽 포인트</h3><p class="muted">댓글 26 · 오늘 21:00</p></div></div></article></section>
      <article class="card"><h2>슬롯 무료체험</h2><div class="grid three"><div class="soft slot"><span class="thumb">게라</span><div><h3>게이트 라이트</h3><p class="muted">프라그마틱 · RTP 96.50%</p></div></div><div class="soft slot"><span class="thumb">문팜</span><div><h3>문 팜</h3><p class="muted">플레이앤고 · RTP 96.20%</p></div></div><div class="soft slot"><span class="thumb">보런</span><div><h3>보이드 런</h3><p class="muted">노리밋시티 · 무료 데모</p></div></div></div></article>
      <article class="card"><h2>바카라 패턴 분석</h2><div id="baccarat" class="grid three"></div></article>
    </section>
    <aside class="side"><article class="card"><h2>미니게임 분석</h2><div id="games" class="grid"></div></article><article class="card"><h2>실시간 포인트</h2><div id="feed" class="grid"></div></article><article class="card"><h2>최신 댓글</h2><p class="muted">커뮤니티 게시판과 관리자 CRUD로 연결되는 포털 구조입니다.</p></article></aside>
  </main>
  <script>
    const renderScores=(items)=>scores.innerHTML=items.slice(0,6).map(m=>'<div class="soft"><p class="muted">'+m.sport+' · '+m.league+' <span class="badge">'+m.status+'</span></p><div class="row"><b>'+m.home+'</b><span class="score">'+m.score+'</span><b>'+m.away+'</b></div></div>').join('');
    const renderBaccarat=(items)=>baccarat.innerHTML=items.slice(0,6).map(t=>'<div class="soft"><div class="row"><b>'+t.name+'</b><span class="muted">'+t.updatedAgo+'</span></div><div class="road">'+t.results.slice(0,28).map(r=>'<span class="cell '+r.toLowerCase()+'">'+r+'</span>').join('')+'</div><p class="muted">P '+t.ratio.player+'% · B '+t.ratio.banker+'% · T '+t.ratio.tie+'%</p></div>').join('');
    const renderGames=(items)=>games.innerHTML=items.map(g=>'<div class="soft"><div class="row"><b>'+g.name+'</b><span class="score">'+g.remainSeconds+'s</span></div><p class="muted">시스템 '+g.systemPick+' · 연승 '+g.streak+'</p></div>').join('');
    const renderFeed=(items)=>feed.innerHTML=items.map(f=>'<div class="soft row"><span>'+f.user+' '+f.action+'</span><b class="mint">+'+f.points+'P</b></div>').join('');
    renderScores(\${JSON.stringify(matches)});renderBaccarat(\${JSON.stringify(tables)});renderGames(\${JSON.stringify(games)});renderFeed(\${JSON.stringify(feed)});
    const es=new EventSource('/api/realtime/stream');es.addEventListener('score',e=>renderScores(JSON.parse(e.data).matches));es.addEventListener('baccarat',e=>renderBaccarat(JSON.parse(e.data).tables));es.addEventListener('minigame',e=>renderGames(JSON.parse(e.data).games));es.addEventListener('points',e=>renderFeed(JSON.parse(e.data).feed));
  </script>
</body></html>\`;

const json = (data) => new Response(JSON.stringify(data), { headers: { "content-type": "application/json; charset=utf-8" } });

async function payload(topic) {
  if (topic === "score") return { source: "mock", matches, refreshedAt: new Date().toISOString() };
  if (topic === "baccarat") return { source: "mock", tables, refreshedAt: new Date().toISOString() };
  if (topic === "minigame") return { source: "mock", games, refreshedAt: new Date().toISOString() };
  return { source: "mock", feed, refreshedAt: new Date().toISOString() };
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/api/score") return json(await payload("score"));
    if (url.pathname === "/api/baccarat/state") return json(await payload("baccarat"));
    if (url.pathname === "/api/minigame/widget") return json(await payload("minigame"));
    if (url.pathname === "/api/points/live") return json(await payload("points"));
    if (url.pathname === "/api/me") return json({ user: { id: "u-demo", nickname: "demo_user", points: 12450 } });
    if (url.pathname === "/api/realtime/stream") {
      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        start(controller) {
          const send = async () => {
            for (const topic of ["score", "baccarat", "minigame", "points"]) {
              controller.enqueue(encoder.encode("event: " + topic + "\n"));
              controller.enqueue(encoder.encode("data: " + JSON.stringify(await payload(topic)) + "\n\n"));
            }
          };
          send();
          const timer = setInterval(send, 12000);
          request.signal.addEventListener("abort", () => { clearInterval(timer); controller.close(); });
        }
      });
      return new Response(stream, { headers: { "content-type": "text/event-stream; charset=utf-8", "cache-control": "no-cache" } });
    }
    if (url.pathname === "/rss.xml" || url.pathname === "/atom.xml") return new Response("", { headers: { "content-type": "application/xml" } });
    return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
  }
};
`;

await mkdir(outDir, { recursive: true });
await writeFile(new URL("index.js", outDir), worker);
console.log("dist/server/index.js");
