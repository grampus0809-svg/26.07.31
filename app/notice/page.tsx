import { SiteShell } from "@/components/SiteShell";
import { notices } from "@/lib/data";

export default function NoticePage() {
  return (
    <SiteShell>
      <section className="glass rounded-lg p-5">
        <h1 className="text-2xl font-black">공지사항</h1>
      </section>
      <section className="mt-5 space-y-3">
        {notices.map((notice) => (
          <article key={notice.id} className="soft-card rounded-lg p-5">
            <p className="text-xs text-[var(--muted)]">{notice.createdAt}</p>
            <h2 className="mt-2 text-xl font-black">{notice.title}</h2>
            <p className="mt-3 text-sm text-[var(--muted)]">{notice.body}</p>
          </article>
        ))}
      </section>
    </SiteShell>
  );
}
