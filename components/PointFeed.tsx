"use client";

import { useCallback } from "react";
import type { PointEvent } from "@/lib/types";
import { useRealtimeResource } from "./useRealtimeResource";

export function PointFeed({ initialFeed }: { initialFeed: PointEvent[] }) {
  const selectFeed = useCallback((payload: unknown) => {
    const data = payload as { feed?: PointEvent[] };
    return data.feed ?? initialFeed;
  }, [initialFeed]);
  const feed = useRealtimeResource("points", "/api/points/live", initialFeed, selectFeed, 12000);

  return (
    <div className="space-y-2">
      {feed.map((item, index) => (
        <div key={`${item.user}-${index}`} className="flex items-center justify-between gap-3 rounded bg-white/[0.04] px-3 py-2 text-xs">
          <div>
            <strong>{item.user}</strong>
            <span className="ml-2 text-[var(--muted)]">{item.action}</span>
          </div>
          <span className="font-mono text-[var(--mint)]">+{item.points}P</span>
        </div>
      ))}
    </div>
  );
}
