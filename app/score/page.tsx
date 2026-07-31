import { LiveScoreTicker } from "@/components/LiveScoreTicker";
import { SiteShell } from "@/components/SiteShell";
import { matches } from "@/lib/data";

const sports = ["전체", "축구", "야구", "농구", "배구", "아이스하키", "미식축구", "테니스", "e스포츠"];
const states = ["전체", "대기중", "진행중", "종료"];
const views = ["시간순", "확장형", "종목순"];

export default function ScorePage() {
  return (
    <SiteShell>
      <section className="glass rounded-lg p-5">
        <h1 className="text-2xl font-black">라이브스코어</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">진행 중 경기는 10~30초 단위 자동 갱신을 기준으로 설계했습니다.</p>
        <FilterRow title="종목" items={sports} />
        <FilterRow title="상태" items={states} />
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {["이전일", "오늘", "다음일"].map((item) => (
            <button key={item} className="rounded border border-white/10 px-3 py-2 text-sm text-[var(--muted)]">{item}</button>
          ))}
          <div className="ml-auto flex gap-2">
            {views.map((item) => (
              <button key={item} className="rounded bg-white/[0.05] px-3 py-2 text-sm">{item}</button>
            ))}
          </div>
        </div>
      </section>
      <section className="mt-5 glass rounded-lg p-5">
        <LiveScoreTicker initialMatches={matches} />
      </section>
    </SiteShell>
  );
}

function FilterRow({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <span className="w-12 text-sm text-[var(--muted)]">{title}</span>
      {items.map((item, index) => (
        <button key={item} className={`rounded px-3 py-2 text-sm ${index === 0 ? "bg-[var(--mint)] text-black" : "bg-white/[0.05] text-[var(--muted)]"}`}>
          {item}
        </button>
      ))}
    </div>
  );
}
