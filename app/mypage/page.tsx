import { SiteShell } from "@/components/SiteShell";

const sections = ["내 포인트", "내 게시글", "내 댓글", "예측 참여 내역", "포인트 사용 내역"];

export default function MyPage() {
  return (
    <SiteShell>
      <section className="glass rounded-lg p-5">
        <p className="text-sm text-[var(--mint)]">demo_user</p>
        <h1 className="mt-2 text-3xl font-black">마이페이지</h1>
        <p className="mt-3 font-mono text-4xl text-[var(--mint)]">12,450P</p>
      </section>
      <section className="mt-5 grid gap-4 md:grid-cols-2">
        {sections.map((section) => (
          <article key={section} className="soft-card rounded-lg p-5">
            <h2 className="font-black">{section}</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">로그인 연동 후 실제 사용자 데이터가 표시됩니다.</p>
          </article>
        ))}
      </section>
    </SiteShell>
  );
}
