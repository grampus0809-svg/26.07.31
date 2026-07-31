import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { communityPosts } from "@/lib/data";
import type { CommunityPost } from "@/lib/types";

export function BoardPage({ category, title, description }: { category: CommunityPost["category"]; title: string; description: string }) {
  const posts = communityPosts.filter((post) => post.category === category);

  return (
    <SiteShell>
      <section className="glass rounded-lg p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black">{title}</h1>
            <p className="mt-2 text-sm text-[var(--muted)]">{description}</p>
          </div>
          <button className="rounded bg-[var(--mint)] px-4 py-3 font-black text-black">글쓰기</button>
        </div>
      </section>
      <section className="mt-5 space-y-3">
        {posts.map((post) => (
          <Link key={post.id} href={`/${category}/${post.id}`} className="grid grid-cols-[72px_1fr] gap-4 rounded-lg border border-white/10 bg-[var(--panel)] p-3">
            <span className="flex aspect-square items-center justify-center rounded bg-white/[0.06] font-black text-[var(--mint)]">{post.thumb}</span>
            <span className="min-w-0">
              <strong className="block truncate">{post.title}</strong>
              <span className="mt-2 block text-sm text-[var(--muted)]">조회수 {post.views.toLocaleString()} · 댓글 {post.comments} · {post.createdAt}</span>
            </span>
          </Link>
        ))}
      </section>
      <div className="mt-5 flex justify-center gap-2">
        {[1, 2, 3].map((page) => (
          <button key={page} className={`h-9 w-9 rounded ${page === 1 ? "bg-[var(--mint)] text-black" : "bg-white/[0.05]"}`}>{page}</button>
        ))}
      </div>
    </SiteShell>
  );
}
