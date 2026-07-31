"use client";

import { useEffect, useRef, useState } from "react";

export function useRealtimeResource<T>(
  eventName: string,
  fallbackUrl: string,
  initialValue: T,
  selectValue: (payload: unknown) => T,
  intervalMs: number
) {
  const [value, setValue] = useState(initialValue);
  const selectRef = useRef(selectValue);

  useEffect(() => {
    selectRef.current = selectValue;
  }, [selectValue]);

  useEffect(() => {
    let source: EventSource | null = null;
    let timer: number | null = null;
    let stopped = false;

    const poll = async () => {
      try {
        const response = await fetch(fallbackUrl, { cache: "no-store" });
        if (!response.ok) return;
        setValue(selectRef.current(await response.json()));
      } catch {
        // Keep the last good value on transient network errors.
      }
    };

    const startPolling = () => {
      if (timer !== null || stopped) return;
      poll();
      timer = window.setInterval(poll, intervalMs);
    };

    if ("EventSource" in window) {
      source = new EventSource(`/api/realtime/stream?topics=${eventName}`);
      source.addEventListener(eventName, (event) => {
        setValue(selectRef.current(JSON.parse(event.data)));
      });
      source.onerror = () => {
        source?.close();
        startPolling();
      };
    } else {
      startPolling();
    }

    return () => {
      stopped = true;
      source?.close();
      if (timer !== null) window.clearInterval(timer);
    };
  }, [eventName, fallbackUrl, intervalMs]);

  return value;
}
