"use client";

import { useCallback } from "react";
import type { BaccaratTable } from "@/lib/types";
import { useRealtimeResource } from "./useRealtimeResource";

type Props = {
  tables: BaccaratTable[];
  limit?: number;
};

export function BaccaratBoard({ tables, limit }: Props) {
  const selectTables = useCallback((payload: unknown) => {
    const data = payload as { tables?: BaccaratTable[] };
    return data.tables ?? tables;
  }, [tables]);
  const items = useRealtimeResource("baccarat", "/api/baccarat/state", tables, selectTables, 10000);

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {items.slice(0, limit ?? items.length).map((table) => (
        <article key={table.id} className="soft-card rounded-lg p-4">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <h3 className="font-bold">{table.name}</h3>
              <p className="text-xs text-[var(--muted)]">{table.updatedAgo} 업데이트</p>
            </div>
            <button className="rounded bg-[var(--mint-soft)] px-3 py-1 text-xs font-bold text-[var(--mint)]">
              무료 예측
            </button>
          </div>
          <BigRoad results={table.results} />
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
            <Ratio label="P" value={table.ratio.player} tone="text-sky-300" />
            <Ratio label="B" value={table.ratio.banker} tone="text-rose-300" />
            <Ratio label="T" value={table.ratio.tie} tone="text-emerald-300" />
          </div>
        </article>
      ))}
    </div>
  );
}

function BigRoad({ results }: { results: BaccaratTable["results"] }) {
  return (
    <div className="grid grid-cols-7 gap-1" aria-label="바카라 최근 결과 빅로드">
      {results.slice(0, 28).map((result, index) => (
        <span
          key={`${result}-${index}`}
          className={`flex aspect-square items-center justify-center rounded border text-xs font-black ${resultClass(result)}`}
        >
          {result}
        </span>
      ))}
    </div>
  );
}

function Ratio({ label, value, tone }: { label: string; value: number; tone: string }) {
  return (
    <div className="rounded bg-white/[0.04] p-2">
      <p className={`font-bold ${tone}`}>{label}</p>
      <p className="mt-1 font-mono">{value}%</p>
    </div>
  );
}

function resultClass(result: "P" | "B" | "T") {
  if (result === "P") return "border-sky-400/30 bg-sky-400/10 text-sky-200";
  if (result === "B") return "border-rose-400/30 bg-rose-400/10 text-rose-200";
  return "border-emerald-400/30 bg-emerald-400/10 text-emerald-200";
}
