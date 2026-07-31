import { SiteShell } from "@/components/SiteShell";
import { safetyPartners } from "@/lib/data";

export default function SafetyPage() {
  return (
    <SiteShell>
      <section className="glass rounded-lg p-5">
        <h1 className="text-2xl font-black">보증업체 소개</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">검증 상태, 예치 여부, 입점 문의 상태를 관리자가 수정할 수 있는 구조입니다.</p>
      </section>
      <section className="mt-5 grid gap-4 md:grid-cols-3">
        {safetyPartners.map((partner) => (
          <article key={partner.name} className="soft-card rounded-lg p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black">{partner.name}</h2>
              <span className="rounded bg-[var(--mint-soft)] px-3 py-1 text-xs text-[var(--mint)]">{partner.status}</span>
            </div>
            <p className="mt-3 text-sm text-[var(--muted)]">{partner.description}</p>
            <p className="mt-4 text-sm">보증금: <strong>{partner.deposit}</strong></p>
            <button className="mt-4 rounded border border-white/10 px-4 py-3 text-sm">입점 문의</button>
          </article>
        ))}
      </section>
    </SiteShell>
  );
}
