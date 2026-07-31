import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { slotGames } from "@/lib/data";

const vendors = ["전체", "프라그마틱", "플레이앤고", "하바네로", "CQ9", "부운고", "노리밋시티"];

export default function SlotsPage() {
  return (
    <SiteShell>
      <section className="glass rounded-lg p-5">
        <h1 className="text-2xl font-black">슬롯 무료체험 목록</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">실제 현금 베팅이 아닌 무료 데모와 게임 정보 안내 페이지입니다.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto]">
          <input aria-label="슬롯 검색" placeholder="게임명 또는 벤더 검색" className="rounded border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-[var(--mint)]" />
          <div className="flex gap-2 overflow-x-auto">
            {vendors.map((vendor, index) => (
              <button key={vendor} className={`shrink-0 rounded px-3 py-2 text-sm ${index === 0 ? "bg-[var(--mint)] text-black" : "bg-white/[0.05] text-[var(--muted)]"}`}>
                {vendor}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {slotGames.map((game) => (
          <Link key={game.code} href={`/slots/${game.code}`} className="soft-card overflow-hidden rounded-lg">
            <div className="flex aspect-[5/2] items-center justify-center text-4xl font-black text-black" style={{ background: game.color }}>
              {game.name}
            </div>
            <div className="grid gap-3 p-4">
              <h2 className="text-lg font-black">{game.name}</h2>
              <div className="grid grid-cols-3 gap-2 text-xs text-[var(--muted)]">
                <span>RTP {game.rtp}</span>
                <span>{game.volatility}</span>
                <span>{game.maxWin}</span>
              </div>
              <span className="w-fit rounded bg-[var(--mint-soft)] px-3 py-2 text-xs font-bold text-[var(--mint)]">무료체험</span>
            </div>
          </Link>
        ))}
      </section>
    </SiteShell>
  );
}
