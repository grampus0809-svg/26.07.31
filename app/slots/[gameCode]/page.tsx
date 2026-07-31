import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { slotGames } from "@/lib/data";

export default function SlotDetailPage({ params }: { params: { gameCode: string } }) {
  const game = slotGames.find((item) => item.code === params.gameCode);
  if (!game) notFound();

  return (
    <SiteShell>
      <section className="glass overflow-hidden rounded-lg">
        <div className="flex aspect-[4/1] min-h-44 items-center justify-center text-5xl font-black text-black" style={{ background: game.color }}>
          {game.name}
        </div>
        <div className="p-5">
          <p className="text-sm text-[var(--mint)]">{game.vendor}</p>
          <h1 className="mt-2 text-3xl font-black">{game.name} 무료체험</h1>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <Metric label="RTP" value={game.rtp} />
            <Metric label="변동성" value={game.volatility} />
            <Metric label="최대배당" value={game.maxWin} />
          </div>
          <p className="mt-5 text-sm text-[var(--muted)]">이 상세 페이지는 무료 데모 안내와 게임 특성 소개만 제공합니다. 현금 베팅, 입출금, 환전 기능은 포함하지 않습니다.</p>
          <button className="mt-5 rounded bg-[var(--mint)] px-4 py-3 font-black text-black">무료 데모 열기</button>
        </div>
      </section>
    </SiteShell>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded bg-white/[0.04] p-4">
      <p className="text-xs text-[var(--muted)]">{label}</p>
      <p className="mt-2 text-xl font-black">{value}</p>
    </div>
  );
}
