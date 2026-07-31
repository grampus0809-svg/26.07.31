import Link from "next/link";
import { navItems, notices, miniGames, pointFeed, communityPosts } from "@/lib/data";
import { MiniGameWidget } from "./MiniGameWidget";
import { PointFeed } from "./PointFeed";

export function SiteShell({ children, sidebar = true }: { children: React.ReactNode; sidebar?: boolean }) {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050706]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--mint)] font-black text-black">M</span>
            <span className="text-lg font-black tracking-normal">민트아레나</span>
          </Link>
          <nav className="no-scrollbar hidden flex-1 items-center gap-1 overflow-x-auto text-sm text-[var(--muted)] lg:flex">
            {navItems.map(([label, href]) => (
              <Link key={href} href={href} className="rounded px-3 py-2 hover:bg-white/[0.06] hover:text-white">
                {label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Link href="/mypage" className="hidden rounded border border-white/10 px-3 py-2 text-sm text-[var(--muted)] sm:block">로그인</Link>
            <Link href="/mypage" className="rounded bg-[var(--mint)] px-3 py-2 text-sm font-bold text-black">회원가입</Link>
          </div>
        </div>
        <nav className="no-scrollbar mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-3 text-sm text-[var(--muted)] lg:hidden">
          {navItems.map(([label, href]) => (
            <Link key={href} href={href} className="shrink-0 rounded bg-white/[0.04] px-3 py-2">
              {label}
            </Link>
          ))}
        </nav>
      </header>

      <main className={`mx-auto grid max-w-7xl gap-5 px-4 py-5 ${sidebar ? "lg:grid-cols-[minmax(0,1fr)_360px]" : ""}`}>
        <section className="min-w-0">{children}</section>
        {sidebar ? <Sidebar /> : null}
      </main>

      <footer className="mt-8 border-t border-white/10 bg-black/20">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-8 text-sm text-[var(--muted)] md:grid-cols-[1fr_auto]">
          <p>
            민트아레나는 무료 분석 콘텐츠와 커뮤니티 리워드를 제공하는 포털입니다. 실제 현금 베팅, 환전, 입출금 기능은 제공하지 않습니다.
          </p>
          <div className="flex flex-wrap gap-3">
            {["사이트 소개", "이용약관", "개인정보처리방침", "청소년보호정책", "고객센터"].map((item) => (
              <Link key={item} href="/notice" className="hover:text-white">{item}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

function Sidebar() {
  const latestComments = communityPosts.slice(0, 5);

  return (
    <aside className="space-y-4">
      <section className="glass rounded-lg p-4">
        <p className="text-xs font-bold text-[var(--mint)]">공지</p>
        <Link href="/notice" className="mt-2 block font-bold">{notices[0].title}</Link>
        <p className="mt-2 text-sm text-[var(--muted)]">{notices[0].body}</p>
      </section>
      <section className="glass rounded-lg p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-bold">미니게임 분석</h2>
          <Link href="/minigame-analysis" className="text-xs text-[var(--mint)]">전체</Link>
        </div>
        <MiniGameWidget games={miniGames.slice(0, 3)} />
      </section>
      <section className="glass rounded-lg p-4">
        <h2 className="mb-3 font-bold">실시간 포인트 적립</h2>
        <PointFeed initialFeed={pointFeed} />
      </section>
      <section className="glass rounded-lg p-4">
        <h2 className="mb-3 font-bold">최신 댓글</h2>
        <div className="space-y-2 text-sm">
          {latestComments.map((post) => (
            <Link key={post.id} href={`/${post.category}`} className="block truncate rounded bg-white/[0.04] px-3 py-2 hover:bg-white/[0.08]">
              {post.title} <span className="text-[var(--muted)]">({post.comments})</span>
            </Link>
          ))}
        </div>
      </section>
    </aside>
  );
}
