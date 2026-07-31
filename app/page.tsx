import Link from "next/link";
import { BaccaratBoard } from "@/components/BaccaratBoard";
import { LiveScoreTicker } from "@/components/LiveScoreTicker";
import { SiteShell } from "@/components/SiteShell";
import {
  analysisPosts,
  baccaratTables,
  communityPosts,
  matches,
  notices,
  pointRules,
  slotGames
} from "@/lib/data";

export default function HomePage() {
  return (
    <SiteShell>
      <div className="space-y-5">
        <section className="glass rounded-lg p-4 sm:p-5">
          <Link href="/notice" className="grid gap-3 md:grid-cols-[auto_1fr_auto] md:items-center">
            <span className="rounded bg-[var(--mint)] px-3 py-2 text-sm font-black text-black">공지</span>
            <div>
              <h1 className="text-xl font-black sm:text-2xl">{notices[0].title}</h1>
              <p className="mt-1 text-sm text-[var(--muted)]">{notices[0].body}</p>
            </div>
            <span className="text-sm text-[var(--mint)]">상세 보기</span>
          </Link>
        </section>

        <section className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
          <Panel title="라이브스코어" href="/score" action="전체 보기">
            <LiveScoreTicker initialMatches={matches.slice(0, 6)} />
          </Panel>

          <Panel title="스포츠분석" href="/sport" action="분석글 보기">
            <div className="grid gap-3">
              {analysisPosts.map((post) => (
                <Link key={post.id} href={`/sport/${post.slug}`} className="soft-card rounded-lg p-4 hover:border-[var(--mint)]/40">
                  <div className="mb-2 flex flex-wrap gap-2 text-xs text-[var(--muted)]">
                    <span>{post.sport}</span>
                    <span>{post.league}</span>
                    <span>{post.kickoff}</span>
                  </div>
                  <h3 className="font-bold">{post.title}</h3>
                  <p className="mt-2 text-sm text-[var(--muted)]">{post.home} vs {post.away} · 댓글 {post.comments}</p>
                </Link>
              ))}
            </div>
          </Panel>
        </section>

        <Panel title="슬롯 무료체험" href="/slots" action="전체 목록">
          <div className="mb-4 flex gap-2 overflow-x-auto pb-1 text-xs">
            {["프라그마틱", "플레이앤고", "하바네로", "CQ9", "부운고", "노리밋시티"].map((vendor) => (
              <Link key={vendor} href={`/slots?vendor=${encodeURIComponent(vendor)}`} className="shrink-0 rounded-full border border-white/10 px-3 py-2 text-[var(--muted)] hover:text-white">
                {vendor}
              </Link>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {slotGames.slice(0, 10).map((game) => (
              <Link key={game.code} href={`/slots/${game.code}`} className="soft-card overflow-hidden rounded-lg hover:border-[var(--mint)]/40">
                <div className="flex aspect-[4/3] items-center justify-center text-3xl font-black text-black" style={{ background: game.color }}>
                  {game.name.slice(0, 2)}
                </div>
                <div className="p-3">
                  <h3 className="truncate font-bold">{game.name}</h3>
                  <p className="mt-1 text-xs text-[var(--muted)]">{game.vendor} · RTP {game.rtp}</p>
                  <span className="mt-3 inline-flex rounded bg-[var(--mint-soft)] px-3 py-2 text-xs font-bold text-[var(--mint)]">
                    무료체험
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-3 text-xs text-[var(--muted)]">모든 슬롯 콘텐츠는 실제 현금 베팅이 아닌 무료 데모 안내입니다.</p>
        </Panel>

        <Panel title="바카라 패턴 분석" href="/baccarat" action="테이블 전체">
          <BaccaratBoard tables={baccaratTables} limit={6} />
        </Panel>

        <section className="grid gap-5 xl:grid-cols-3">
          <CommunityList title="유머/이슈" href="/humor" category="humor" />
          <CommunityList title="움짤자료" href="/gif" category="gif" />
          <CommunityList title="이미지 게시판" href="/warning" category="warning" />
        </section>

        <section className="glass rounded-lg p-5">
          <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-bold text-[var(--mint)]">포인트 리워드</p>
              <h2 className="mt-2 text-2xl font-black">출석, 댓글, 추천, 예측 참여로 내부 포인트를 모으세요</h2>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-[var(--muted)]">
                {pointRules.slice(0, 4).map(([name, detail, points]) => (
                  <span key={name} className="rounded bg-white/[0.05] px-3 py-2">{name} · {detail} · +{points}P</span>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <Link href="/mypage" className="rounded border border-white/10 px-4 py-3 font-bold">로그인</Link>
              <Link href="/mypage" className="rounded bg-[var(--mint)] px-4 py-3 font-black text-black">회원가입</Link>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}

function Panel({ title, href, action, children }: { title: string; href: string; action: string; children: React.ReactNode }) {
  return (
    <section className="glass rounded-lg p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-black">{title}</h2>
        <Link href={href} className="rounded bg-white/[0.05] px-3 py-2 text-xs text-[var(--mint)]">{action}</Link>
      </div>
      {children}
    </section>
  );
}

function CommunityList({ title, href, category }: { title: string; href: string; category: "humor" | "gif" | "warning" }) {
  const posts = communityPosts.filter((post) => post.category === category).slice(0, 5);

  return (
    <section className="glass rounded-lg p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-black">{title}</h2>
        <Link href={href} className="text-xs text-[var(--mint)]">더보기</Link>
      </div>
      <div className="space-y-3">
        {posts.map((post) => (
          <Link key={post.id} href={href} className="grid grid-cols-[52px_1fr] gap-3 rounded bg-white/[0.04] p-2 hover:bg-white/[0.08]">
            <span className="flex aspect-square items-center justify-center rounded bg-[var(--panel-soft)] text-sm font-black text-[var(--mint)]">{post.thumb}</span>
            <span className="min-w-0">
              <strong className="block truncate text-sm">{post.title}</strong>
              <span className="mt-1 block text-xs text-[var(--muted)]">조회 {post.views.toLocaleString()} · 댓글 {post.comments} · {post.createdAt}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
