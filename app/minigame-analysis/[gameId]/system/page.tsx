import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { miniGames } from "@/lib/data";

export default function MiniGameSystemPage({ params }: { params: { gameId: string } }) {
  const game = miniGames.find((item) => item.id === params.gameId);
  if (!game) notFound();

  return (
    <SiteShell>
      <section className="glass rounded-lg p-5">
        <p className="text-sm text-[var(--mint)]">{game.family}</p>
        <h1 className="mt-2 text-3xl font-black">{game.name} 시스템 분석</h1>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <Metric label="시스템 픽" value={game.systemPick} />
          <Metric label="일반 픽" value={game.publicPick} />
          <Metric label="연승" value={`${game.streak}회`} />
        </div>
        <p className="mt-5 text-sm text-[var(--muted)]">분석 콘텐츠는 무료 정보 제공용이며 실제 베팅, 환전, 수익 보장을 제공하지 않습니다.</p>
      </section>
    </SiteShell>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white/[0.04] p-4">
      <p className="text-xs text-[var(--muted)]">{label}</p>
      <p className="mt-2 text-xl font-black">{value}</p>
    </div>
  );
}
