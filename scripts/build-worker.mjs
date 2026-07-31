import { mkdir, writeFile } from "node:fs/promises";

const outDir = new URL("../dist/server/", import.meta.url);

const worker = String.raw`
const matches = [
  { id: "m1", sport: "\uCD95\uAD6C", league: "K\uB9AC\uADF81", status: "\uC9C4\uD589\uC911", kickoff: "20:00", home: "\uC11C\uC6B8", away: "\uC6B8\uC0B0", score: "1 - 1" },
  { id: "m2", sport: "\uC57C\uAD6C", league: "KBO", status: "\uC9C4\uD589\uC911", kickoff: "19:30", home: "LG", away: "\uC0BC\uC131", score: "4 - 2" },
  { id: "m3", sport: "\uB18D\uAD6C", league: "NBA", status: "\uB300\uAE30\uC911", kickoff: "22:10", home: "LA", away: "\uB374\uBC84", score: "0 - 0" },
  { id: "m4", sport: "\uBC30\uAD6C", league: "V\uB9AC\uADF8", status: "\uC885\uB8CC", kickoff: "17:00", home: "\uD604\uB300", away: "\uB300\uD55C", score: "3 - 1" },
  { id: "m5", sport: "e\uC2A4\uD3EC\uCE20", league: "LCK", status: "\uB300\uAE30\uC911", kickoff: "21:00", home: "T1", away: "GEN", score: "0 - 0" },
  { id: "m6", sport: "\uD14C\uB2C8\uC2A4", league: "ATP", status: "\uC9C4\uD589\uC911", kickoff: "18:40", home: "\uAD8C\uC21C\uC6B0", away: "M. Lee", score: "1 - 0" }
];

const tables = Array.from({ length: 36 }, (_, index) => {
  const results = Array.from({ length: 28 }, (_, i) => ["P", "B", "T"][(index + i + (i % 5 === 0 ? 2 : 0)) % 3]);
  const total = results.length;
  return {
    id: "bt-" + (index + 1),
    name: "\uBBFC\uD2B8 \uD14C\uC774\uBE14 " + String(index + 1).padStart(2, "0"),
    updatedAgo: ((index % 8) + 1) + "\uCD08 \uC804",
    results,
    ratio: {
      player: Math.round(results.filter((item) => item === "P").length / total * 100),
      banker: Math.round(results.filter((item) => item === "B").length / total * 100),
      tie: Math.round(results.filter((item) => item === "T").length / total * 100)
    }
  };
});

const games = [
  { id: "powerball", name: "\uD30C\uC6CC\uBCFC", family: "\uC22B\uC790\uD615", remainSeconds: 76, recent: ["\uD640", "\uC5B8\uB354", "\uC9DD", "\uC624\uBC84"], systemPick: "\uD640 + \uC5B8\uB354", publicPick: "\uC9DD", streak: 4 },
  { id: "ladder", name: "\uC0AC\uB2E4\uB9AC", family: "\uBC29\uD5A5\uD615", remainSeconds: 118, recent: ["\uC88C", "\uC6B0", "\uC88C", "\uC88C"], systemPick: "\uC88C", publicPick: "\uC6B0", streak: 2 },
  { id: "keno", name: "\uD0A4\uB178", family: "\uC22B\uC790\uD615", remainSeconds: 205, recent: ["\uB300", "\uC18C", "\uB300", "\uB300"], systemPick: "\uB300", publicPick: "\uB300", streak: 5 }
];

const feed = [
  { user: "mint77", action: "\uCD9C\uC11D \uCCB4\uD06C", points: 100, at: "\uBC29\uAE08" },
  { user: "score9", action: "\uBD84\uC11D\uAE00 \uCD94\uCC9C", points: 15, at: "1\uBD84 \uC804" },
  { user: "greenpick", action: "\uC608\uCE21 \uC801\uC911", points: 300, at: "3\uBD84 \uC804" }
];

const html = [
'<!doctype html><html lang="ko"><head><meta charset="utf-8" />',
'<meta name="viewport" content="width=device-width,initial-scale=1" />',
'<title>\uBBFC\uD2B8\uC544\uB808\uB098</title>',
'<meta name="description" content="\uB77C\uC774\uBE0C\uC2A4\uCF54\uC5B4, \uBD84\uC11D\uAE00, \uBB34\uB8CC\uCCB4\uD5D8, \uCEE4\uBBA4\uB2C8\uD2F0 \uD3EC\uD138" />',
'<style>:root{--bg:#050706;--panel:#0b1110;--line:rgba(173,255,214,.13);--mint:#38f5a8;--muted:#94a7a0}*{box-sizing:border-box}body{margin:0;background:radial-gradient(circle at top left,rgba(56,245,168,.12),transparent 30rem),var(--bg);color:#edf7f2;font-family:Arial,sans-serif}a{color:inherit;text-decoration:none}header{position:sticky;top:0;background:rgba(5,7,6,.92);border-bottom:1px solid #ffffff18;backdrop-filter:blur(14px);z-index:10}.wrap{max-width:1200px;margin:0 auto;padding:16px}.head{display:flex;gap:16px;align-items:center}.logo{display:flex;align-items:center;gap:10px;font-weight:900;font-size:20px}.mark{display:grid;place-items:center;width:36px;height:36px;border-radius:8px;background:var(--mint);color:#000}.nav{display:flex;gap:8px;overflow:auto;margin-left:auto}.nav a,.btn{border-radius:6px;background:#ffffff0a;padding:10px 12px;color:var(--muted);font-size:14px}.btn.primary{background:var(--mint);color:#000;font-weight:900}main{max-width:1200px;margin:0 auto;padding:20px 16px;display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:20px}.grid{display:grid;gap:16px}.two{grid-template-columns:1fr 1fr}.three{grid-template-columns:repeat(3,1fr)}.card{background:linear-gradient(180deg,#111918,#080c0b);border:1px solid var(--line);border-radius:8px;padding:18px;box-shadow:0 20px 70px #0005}.soft{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:14px}h1,h2,h3,p{margin:0}h1{font-size:28px}h2{font-size:18px;margin-bottom:14px}.muted{color:var(--muted);font-size:14px}.mint{color:var(--mint)}.row{display:flex;justify-content:space-between;gap:12px;align-items:center}.score{font-family:monospace;background:#0005;border-radius:5px;padding:6px 12px}.badge{border-radius:999px;padding:5px 8px;background:#38f5a824;color:var(--mint);font-size:12px}.slot{display:grid;grid-template-columns:72px 1fr;gap:12px}.thumb{display:grid;place-items:center;aspect-ratio:1;border-radius:7px;background:var(--mint);color:#000;font-weight:900}.road{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}.cell{display:grid;place-items:center;aspect-ratio:1;border-radius:4px;border:1px solid #ffffff22;font-size:12px;font-weight:900}.p{color:#93c5fd;background:#60a5fa22}.b{color:#fda4af;background:#fb718522}.t{color:#86efac;background:#4ade8022}.side{display:grid;gap:16px}@media(max-width:900px){main{grid-template-columns:1fr}.two,.three{grid-template-columns:1fr}.head{align-items:flex-start;flex-direction:column}.nav{margin-left:0;width:100%}}</style>',
'</head><body><header><div class="wrap head"><a class="logo" href="/"><span class="mark">M</span>\uBBFC\uD2B8\uC544\uB808\uB098</a><nav class="nav"><a href="/score">\uB77C\uC774\uBE0C\uC2A4\uCF54\uC5B4</a><a href="/sport">\uC885\uD569\uBD84\uC11D</a><a href="/baccarat">\uBC14\uCE74\uB77C</a><a href="/slots">\uC2AC\uB86F\uCCB4\uD5D8</a><a href="/admin">\uAD00\uB9AC\uC790</a><a class="btn primary" href="/mypage">\uD68C\uC6D0\uAC00\uC785</a></nav></div></header>',
'<main><section class="grid"><article class="card"><p class="mint">\uACF5\uC9C0</p><h1>\uBBFC\uD2B8\uC544\uB808\uB098 \uBCA0\uD0C0 \uC624\uD508 \uBC0F \uBB34\uB8CC \uBD84\uC11D \uCF58\uD150\uCE20 \uC6B4\uC601 \uC548\uB0B4</h1><p class="muted">\uD604\uAE08 \uBCA0\uD305, \uD658\uC804, \uC785\uCD9C\uAE08 \uAE30\uB2A5 \uC5C6\uC774 \uBB34\uB8CC \uBD84\uC11D\uACFC \uB0B4\uBD80 \uD3EC\uC778\uD2B8 \uB9AC\uC6CC\uB4DC\uB9CC \uC81C\uACF5\uD569\uB2C8\uB2E4.</p></article>',
'<section class="grid two"><article class="card"><h2>\uB77C\uC774\uBE0C\uC2A4\uCF54\uC5B4</h2><div id="scores" class="grid"></div></article><article class="card"><h2>\uC2A4\uD3EC\uCE20\uBD84\uC11D</h2><div class="grid"><div class="soft"><h3>\uC11C\uC6B8 vs \uC6B8\uC0B0, \uC804\uBC29 \uC555\uBC15 \uAC15\uB3C4</h3><p class="muted">\uB313\uAE00 18 · \uC624\uB298 20:00</p></div><div class="soft"><h3>KBO \uD6C4\uBC18 \uBCC0\uC218 \uBD84\uC11D</h3><p class="muted">\uB313\uAE00 11 · \uC624\uB298 19:30</p></div></div></article></section>',
'<article class="card"><h2>\uC2AC\uB86F \uBB34\uB8CC\uCCB4\uD5D8</h2><div class="grid three"><div class="soft slot"><span class="thumb">GL</span><div><h3>\uAC8C\uC774\uD2B8 \uB77C\uC774\uD2B8</h3><p class="muted">\uD504\uB77C\uADF8\uB9C8\uD2F1 · RTP 96.50%</p></div></div><div class="soft slot"><span class="thumb">MF</span><div><h3>\uBB38 \uD31C</h3><p class="muted">\uD50C\uB808\uC774\uC564\uACE0 · RTP 96.20%</p></div></div><div class="soft slot"><span class="thumb">VR</span><div><h3>\uBCF4\uC774\uB4DC \uB7F0</h3><p class="muted">\uB178\uB9AC\uBC0B\uC2DC\uD2F0 · \uBB34\uB8CC \uB370\uBAA8</p></div></div></div></article>',
'<article class="card"><h2>\uBC14\uCE74\uB77C \uD328\uD134 \uBD84\uC11D</h2><div id="baccarat" class="grid three"></div></article></section>',
'<aside class="side"><article class="card"><h2>\uBBF8\uB2C8\uAC8C\uC784 \uBD84\uC11D</h2><div id="games" class="grid"></div></article><article class="card"><h2>\uC2E4\uC2DC\uAC04 \uD3EC\uC778\uD2B8</h2><div id="feed" class="grid"></div></article><article class="card"><h2>\uCD5C\uC2E0 \uB313\uAE00</h2><p class="muted">\uCEE4\uBBA4\uB2C8\uD2F0\uC640 \uAD00\uB9AC\uC790 CRUD\uB85C \uC5F0\uACB0\uB418\uB294 \uD3EC\uD138 \uAD6C\uC870\uC785\uB2C8\uB2E4.</p></article></aside></main>',
'<script>const renderScores=(items)=>scores.innerHTML=items.slice(0,6).map(m=>"<div class=\\"soft\\"><p class=\\"muted\\">"+m.sport+" · "+m.league+" <span class=\\"badge\\">"+m.status+"</span></p><div class=\\"row\\"><b>"+m.home+"</b><span class=\\"score\\">"+m.score+"</span><b>"+m.away+"</b></div></div>").join("");const renderBaccarat=(items)=>baccarat.innerHTML=items.slice(0,6).map(t=>"<div class=\\"soft\\"><div class=\\"row\\"><b>"+t.name+"</b><span class=\\"muted\\">"+t.updatedAgo+"</span></div><div class=\\"road\\">"+t.results.slice(0,28).map(r=>"<span class=\\"cell "+r.toLowerCase()+"\\">"+r+"</span>").join("")+"</div><p class=\\"muted\\">P "+t.ratio.player+"% · B "+t.ratio.banker+"% · T "+t.ratio.tie+"%</p></div>").join("");const renderGames=(items)=>games.innerHTML=items.map(g=>"<div class=\\"soft\\"><div class=\\"row\\"><b>"+g.name+"</b><span class=\\"score\\">"+g.remainSeconds+"s</span></div><p class=\\"muted\\">\uC2DC\uC2A4\uD15C "+g.systemPick+" · \uC5F0\uC2B9 "+g.streak+"</p></div>").join("");const renderFeed=(items)=>feed.innerHTML=items.map(f=>"<div class=\\"soft row\\"><span>"+f.user+" "+f.action+"</span><b class=\\"mint\\">+"+f.points+"P</b></div>").join("");renderScores('+JSON.stringify(matches)+');renderBaccarat('+JSON.stringify(tables)+');renderGames('+JSON.stringify(games)+');renderFeed('+JSON.stringify(feed)+');const es=new EventSource("/api/realtime/stream");es.addEventListener("score",e=>renderScores(JSON.parse(e.data).matches));es.addEventListener("baccarat",e=>renderBaccarat(JSON.parse(e.data).tables));es.addEventListener("minigame",e=>renderGames(JSON.parse(e.data).games));es.addEventListener("points",e=>renderFeed(JSON.parse(e.data).feed));</script></body></html>'
].join("");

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
