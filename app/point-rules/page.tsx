import { SiteShell } from "@/components/SiteShell";
import { pointRules } from "@/lib/data";

export default function PointRulesPage() {
  return (
    <SiteShell>
      <section className="glass rounded-lg p-5">
        <h1 className="text-2xl font-black">포인트 적립 규칙</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">포인트는 사이트 내부 리워드 용도로만 사용됩니다.</p>
      </section>
      <section className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {pointRules.map(([name, detail, points]) => (
          <article key={name} className="soft-card rounded-lg p-5">
            <p className="text-sm text-[var(--muted)]">{detail}</p>
            <h2 className="mt-2 text-xl font-black">{name}</h2>
            <p className="mt-3 font-mono text-2xl text-[var(--mint)]">+{points}P</p>
          </article>
        ))}
      </section>
    </SiteShell>
  );
}
