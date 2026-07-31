import { analysisPosts, notices } from "@/lib/data";

export async function GET() {
  const items = [...notices.map((notice) => ({
    title: notice.title,
    link: "https://mintarena.example.com/notice",
    description: notice.body,
    date: notice.createdAt
  })), ...analysisPosts.map((post) => ({
    title: post.title,
    link: `https://mintarena.example.com/sport/${post.slug}`,
    description: post.summary,
    date: "2026-07-31"
  }))];

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>민트아레나 피드</title>
    <link>https://mintarena.example.com</link>
    <description>라이브스코어, 분석글, 커뮤니티 업데이트</description>
    ${items.map((item) => `<item><title>${escapeXml(item.title)}</title><link>${item.link}</link><description>${escapeXml(item.description)}</description><pubDate>${new Date(item.date).toUTCString()}</pubDate></item>`).join("")}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "content-type": "application/rss+xml; charset=utf-8"
    }
  });
}

function escapeXml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
