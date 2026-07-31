import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { analysisPosts } from "@/lib/data";

export default function SportPage() {
  return (
    <SiteShell>
      <section className="glass rounded-lg p-5">
        <h1 className="text-2xl font-black">스포츠 분석 게시판</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">경기 정보, 분석 내용, 댓글, 추천 흐름까지 담는 게시판 구조입니다.</p>
      </section>
      <div className="mt-5 grid gap-4">
        {analysisPosts.map((post) => (
          <Link key={post.id} href={`/sport/${post.slug}`} className="glass rounded-lg p-5 hover:border-[var(--mint)]/40">
            <div className="flex flex-wrap gap-2 text-xs text-[var(--muted)]">
              <span>{post.sport}</span>
              <span>{post.league}</span>
              <span>{post.kickoff}</span>
            </div>
            <h2 className="mt-3 text-xl font-black">{post.title}</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">{post.summary}</p>
            <p className="mt-3 text-sm">{post.home} vs {post.away} · 댓글 {post.comments}</p>
          </Link>
        ))}
      </div>
    </SiteShell>
  );
}
