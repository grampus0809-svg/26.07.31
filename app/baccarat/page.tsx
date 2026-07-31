import { BaccaratBoard } from "@/components/BaccaratBoard";
import { SiteShell } from "@/components/SiteShell";
import { baccaratTables } from "@/lib/data";

export default function BaccaratPage() {
  return (
    <SiteShell sidebar={false}>
      <section className="glass rounded-lg p-5">
        <h1 className="text-2xl font-black">바카라 패턴 분석</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">30개 이상 테이블의 최근 결과를 P/B/T와 빅로드 형태로 표시합니다. 무료 예측 참여 시 내부 포인트만 지급됩니다.</p>
      </section>
      <section className="mt-5">
        <BaccaratBoard tables={baccaratTables} />
      </section>
    </SiteShell>
  );
}
