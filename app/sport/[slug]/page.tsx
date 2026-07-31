import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { analysisPosts } from "@/lib/data";

export default function SportDetailPage({ params }: { params: { slug: string } }) {
  const post = analysisPosts.find((item) => item.slug === params.slug);
  if (!post) notFound();

  return (
    <SiteShell>
      <article className="glass rounded-lg p-5">
        <div className="flex flex-wrap gap-2 text-sm text-[var(--muted)]">
          <span>{post.sport}</span>
          <span>{post.league}</span>
          <span>{post.kickoff}</span>
        </div>
        <h1 className="mt-3 text-3xl font-black">{post.title}</h1>
        <div className="mt-5 grid gap-3 rounded-lg bg-white/[0.04] p-4 sm:grid-cols-3">
          <Info label="홈팀" value={post.home} />
          <Info label="원정팀" value={post.away} />
          <Info label="댓글" value={`${post.comments}개`} />
        </div>
        <div className="mt-5 space-y-4 leading-8 text-[var(--muted)]">
          <p>{post.summary}</p>
          <p>최근 경기력, 일정 간격, 교체 자원, 전술 상성, 체력 지표를 종합해 무료 분석 콘텐츠로 제공합니다.</p>
          <p>이 페이지는 정보 공유와 토론 목적이며 실제 현금 베팅 기능을 제공하지 않습니다.</p>
        </div>
        <div className="mt-6 flex gap-2">
          <button className="rounded bg-[var(--mint)] px-4 py-3 font-black text-black">추천</button>
          <button className="rounded border border-white/10 px-4 py-3">댓글 작성</button>
        </div>
      </article>
    </SiteShell>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-[var(--muted)]">{label}</p>
      <p className="mt-1 font-bold">{value}</p>
    </div>
  );
}
