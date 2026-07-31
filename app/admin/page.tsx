const menus = [
  "게시글 관리",
  "회원 관리",
  "댓글 관리",
  "공지 관리",
  "스포츠 경기 데이터 관리",
  "바카라 테이블 데이터 관리",
  "미니게임 데이터 관리",
  "슬롯 게임 목록 관리",
  "포인트 정책 관리",
  "신고 관리"
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[#050706] p-4 text-white">
      <section className="mx-auto max-w-7xl glass rounded-lg p-5">
        <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
          <aside className="rounded-lg border border-white/10 bg-black/20 p-4">
            <h1 className="text-2xl font-black">관리자</h1>
            <p className="mt-2 text-sm text-[var(--muted)]">콘텐츠와 운영 데이터를 통합 관리합니다.</p>
            <div className="mt-5 space-y-2">
              {menus.map((menu, index) => (
                <button key={menu} className={`w-full rounded px-3 py-2 text-left text-sm ${index === 0 ? "bg-[var(--mint)] text-black" : "bg-white/[0.04] text-[var(--muted)]"}`}>
                  {menu}
                </button>
              ))}
            </div>
          </aside>
          <section className="rounded-lg border border-white/10 bg-[var(--panel)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-black">게시글 관리</h2>
              <button className="rounded bg-[var(--mint)] px-4 py-3 font-black text-black">새 공지 작성</button>
            </div>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-sm">
                <thead className="text-left text-[var(--muted)]">
                  <tr>
                    {["ID", "분류", "제목", "상태", "신고", "수정"].map((head) => (
                      <th key={head} className="border-b border-white/10 p-3">{head}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {["스포츠 분석글", "공지사항", "슬롯 목록", "댓글 신고"].map((title, index) => (
                    <tr key={title}>
                      <td className="border-b border-white/10 p-3">#{1000 + index}</td>
                      <td className="border-b border-white/10 p-3">{menus[index]}</td>
                      <td className="border-b border-white/10 p-3">{title}</td>
                      <td className="border-b border-white/10 p-3"><span className="rounded bg-[var(--mint-soft)] px-2 py-1 text-xs text-[var(--mint)]">게시중</span></td>
                      <td className="border-b border-white/10 p-3">{index}</td>
                      <td className="border-b border-white/10 p-3"><button className="rounded border border-white/10 px-3 py-2">수정</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
