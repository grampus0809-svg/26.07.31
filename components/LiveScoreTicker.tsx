"use client";

import { useCallback } from "react";
import type { Match } from "@/lib/types";
import { useRealtimeResource } from "./useRealtimeResource";

type Props = {
  initialMatches: Match[];
  compact?: boolean;
};

export function LiveScoreTicker({ initialMatches, compact = false }: Props) {
  const selectMatches = useCallback((payload: unknown) => {
    const data = payload as { matches?: Match[] };
    return data.matches ?? initialMatches;
  }, [initialMatches]);
  const matches = useRealtimeResource("score", "/api/score", initialMatches, selectMatches, 15000);

  return (
    <div className="space-y-3">
      {matches.slice(0, compact ? 4 : 6).map((match) => (
        <article key={match.id} className="soft-card rounded-lg p-3">
          <div className="mb-2 flex items-center justify-between gap-3 text-xs text-[var(--muted)]">
            <span>{match.sport} · {match.league}</span>
            <span className={`rounded-full px-2 py-1 ${statusClass(match.status)}`}>{match.status}</span>
          </div>
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-sm">
            <strong className="truncate text-left">{match.home}</strong>
            <span className="rounded bg-black/30 px-3 py-1 font-mono text-base text-white">{match.score}</span>
            <strong className="truncate text-right">{match.away}</strong>
          </div>
          <p className="mt-2 text-xs text-[var(--muted)]">시작 {match.kickoff}</p>
        </article>
      ))}
    </div>
  );
}

function statusClass(status: Match["status"]) {
  if (status === "진행중") return "status-live";
  if (status === "종료") return "status-end";
  return "status-wait";
}
