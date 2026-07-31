import Link from "next/link";
import { MiniGameWidget } from "@/components/MiniGameWidget";
import { SiteShell } from "@/components/SiteShell";
import { miniGames } from "@/lib/data";

export default function MiniGamePage() {
  return (
    <SiteShell>
      <section className="glass rounded-lg p-5">
        <h1 className="text-2xl font-black">미니게임 분석</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">파워볼, 사다리, 키노, EOS, 동행, 코인 계열을 무료 분석 콘텐츠로 제공합니다.</p>
      </section>
      <section className="mt-5 glass rounded-lg p-5">
        <MiniGameWidget games={miniGames} />
      </section>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {miniGames.map((game) => (
          <Link key={game.id} href={`/minigame-analysis/${game.id}/system`} className="soft-card rounded-lg p-4">
            <h2 className="font-black">{game.name} 시스템 상세</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">최근 결과, 시스템 픽, 연승 흐름을 상세 확인합니다.</p>
          </Link>
        ))}
      </div>
    </SiteShell>
  );
}
