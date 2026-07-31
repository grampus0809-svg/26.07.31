import { analysisPosts } from "@/lib/data";

export async function GET() {
  const updated = new Date("2026-07-31").toISOString();
  const entries = analysisPosts.map((post) => `
    <entry>
      <title>${escapeXml(post.title)}</title>
      <link href="https://mintarena.example.com/sport/${post.slug}" />
      <id>https://mintarena.example.com/sport/${post.slug}</id>
      <updated>${updated}</updated>
      <summary>${escapeXml(post.summary)}</summary>
    </entry>
  `).join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>민트아레나 Atom</title>
  <id>https://mintarena.example.com/</id>
  <updated>${updated}</updated>
  ${entries}
</feed>`;

  return new Response(xml, {
    headers: {
      "content-type": "application/atom+xml; charset=utf-8"
    }
  });
}

function escapeXml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
