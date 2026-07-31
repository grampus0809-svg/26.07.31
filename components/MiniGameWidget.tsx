"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { MiniGame } from "@/lib/types";
import { useRealtimeResource } from "./useRealtimeResource";

export function MiniGameWidget({ games }: { games: MiniGame[] }) {
  const selectGames = useCallback((payload: unknown) => {
    const data = payload as { games?: MiniGame[] };
    return data.games ?? games;
  }, [games]);
  const items = useRealtimeResource("minigame", "/api/minigame/widget", games, selectGames, 20000);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const countdown = window.setInterval(() => setTick((value) => value + 1), 1000);
    return () => window.clearInterval(countdown);
  }, []);

  useEffect(() => {
    setTick(0);
  }, [items]);

  return (
    <div className="space-y-3">
      {items.map((game) => (
        <MiniGameRow key={game.id} game={game} tick={tick} />
      ))}
    </div>
  );
}

function MiniGameRow({ game, tick }: { game: MiniGame; tick: number }) {
  const remain = useMemo(() => Math.max(game.remainSeconds - tick, 0), [game.remainSeconds, tick]);

  return (
    <article className="soft-card rounded-lg p-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-bold">{game.name}</h3>
          <p className="text-xs text-[var(--muted)]">{game.family}</p>
        </div>
        <div className="rounded bg-black/30 px-3 py-2 text-right font-mono text-sm text-[var(--mint)]">
          {Math.floor(remain / 60)}:{String(remain % 60).padStart(2, "0")}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        {game.recent.map((item, index) => (
          <span key={`${item}-${index}`} className="rounded bg-white/[0.06] px-2 py-1">{item}</span>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
        <span className="rounded bg-[var(--mint-soft)] p-2 text-[var(--mint)]">시스템 {game.systemPick}</span>
        <span className="rounded bg-white/[0.05] p-2">일반 {game.publicPick}</span>
        <span className="rounded bg-white/[0.05] p-2">연승 {game.streak}</span>
      </div>
    </article>
  );
}
