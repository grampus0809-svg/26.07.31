import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { communityPosts } from "@/lib/data";
import type { CommunityPost } from "@/lib/types";

const labels: Record<CommunityPost["category"], string> = {
  humor: "유머/이슈",
  gif: "움짤자료",
  warning: "이미지 게시판"
};

export function CommunityDetail({ category, id }: { category: CommunityPost["category"]; id: string }) {
  const post = communityPosts.find((item) => item.category === category && item.id === id);
  if (!post) notFound();

  return (
    <SiteShell>
      <article className="glass rounded-lg p-5">
        <p className="text-sm text-[var(--mint)]">{labels[category]}</p>
        <h1 className="mt-2 text-3xl font-black">{post.title}</h1>
        <p className="mt-3 text-sm text-[var(--muted)]">조회수 {post.views.toLocaleString()} · 댓글 {post.comments} · {post.createdAt}</p>
        <div className="mt-5 flex aspect-video items-center justify-center rounded-lg bg-white/[0.06] text-5xl font-black text-[var(--mint)]">
          {post.thumb}
        </div>
        <p className="mt-5 leading-8 text-[var(--muted)]">
          더미 게시글 상세 영역입니다. 운영 전환 시 이미지 업로드 메타데이터와 댓글 목록을 PostgreSQL에서 조회하고, 이미지 원본은 전용 스토리지에 보관합니다.
        </p>
        <div className="mt-6 flex gap-2">
          <button className="rounded bg-[var(--mint)] px-4 py-3 font-black text-black">추천</button>
          <button className="rounded border border-white/10 px-4 py-3">댓글 작성</button>
        </div>
      </article>
      <section className="mt-5 glass rounded-lg p-5">
        <h2 className="font-black">댓글</h2>
        <div className="mt-3 space-y-2 text-sm">
          {["좋은 자료 감사합니다.", "정책 안내 확인했습니다.", "다음 업데이트도 기대할게요."].map((comment) => (
            <p key={comment} className="rounded bg-white/[0.04] p-3">{comment}</p>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
