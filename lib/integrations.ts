import Redis from "ioredis";
import { Pool } from "pg";
import {
  baccaratTables,
  matches,
  miniGames,
  pointFeed
} from "@/lib/data";
import type { BaccaratTable, Match, MiniGame, MatchStatus, PointEvent } from "@/lib/types";

type ScoreFilters = {
  sport?: string | null;
  status?: string | null;
  date?: string | null;
};

let pool: Pool | null = null;
let redis: Redis | null = null;

export async function getScoreData(filters: ScoreFilters = {}) {
  const cacheKey = `score:${filters.date ?? "today"}:${filters.sport ?? "all"}:${filters.status ?? "all"}`;
  const cached = await readCache<Match[]>(cacheKey);
  if (cached) return { matches: applyScoreFilters(cached, filters), source: "redis" };

  const external = await readExternal<{ matches?: Match[] } | Match[]>(process.env.SPORTS_SCORE_API_URL, filters);
  const externalMatches = Array.isArray(external) ? external : external?.matches;
  if (externalMatches?.length) {
    await writeCache(cacheKey, externalMatches, 20);
    return { matches: applyScoreFilters(externalMatches, filters), source: "external" };
  }

  const dbMatches = await readMatchesFromDb(filters);
  if (dbMatches.length) {
    await writeCache(cacheKey, dbMatches, 20);
    return { matches: dbMatches, source: "postgres" };
  }

  return { matches: applyScoreFilters(matches, filters), source: "mock" };
}

export async function getBaccaratState() {
  const cacheKey = "baccarat:state";
  const cached = await readCache<BaccaratTable[]>(cacheKey);
  if (cached) return { tables: cached, source: "redis" };

  const external = await readExternal<{ tables?: BaccaratTable[] } | BaccaratTable[]>(process.env.BACCARAT_STATE_API_URL);
  const externalTables = Array.isArray(external) ? external : external?.tables;
  if (externalTables?.length) {
    await writeCache(cacheKey, externalTables, 8);
    return { tables: externalTables, source: "external" };
  }

  const dbTables = await readBaccaratFromDb();
  if (dbTables.length) {
    await writeCache(cacheKey, dbTables, 8);
    return { tables: dbTables, source: "postgres" };
  }

  return { tables: baccaratTables, source: "mock" };
}

export async function getMiniGameWidget() {
  const cacheKey = "minigame:widget";
  const cached = await readCache<MiniGame[]>(cacheKey);
  if (cached) return { games: cached, source: "redis" };

  const external = await readExternal<{ games?: MiniGame[] } | MiniGame[]>(process.env.MINIGAME_WIDGET_API_URL);
  const externalGames = Array.isArray(external) ? external : external?.games;
  if (externalGames?.length) {
    await writeCache(cacheKey, externalGames, 15);
    return { games: externalGames, source: "external" };
  }

  const dbGames = await readMiniGamesFromDb();
  if (dbGames.length) {
    await writeCache(cacheKey, dbGames, 15);
    return { games: dbGames, source: "postgres" };
  }

  return { games: miniGames, source: "mock" };
}

export async function getPointFeed() {
  const cacheKey = "points:live";
  const cached = await readCache<PointEvent[]>(cacheKey);
  if (cached) return { feed: cached, source: "redis" };

  const external = await readExternal<{ feed?: PointEvent[] } | PointEvent[]>(process.env.POINTS_LIVE_API_URL);
  const externalFeed = Array.isArray(external) ? external : external?.feed;
  if (externalFeed?.length) {
    await writeCache(cacheKey, externalFeed, 12);
    return { feed: externalFeed, source: "external" };
  }

  const dbFeed = await readPointFeedFromDb();
  if (dbFeed.length) {
    await writeCache(cacheKey, dbFeed, 12);
    return { feed: dbFeed, source: "postgres" };
  }

  return { feed: pointFeed, source: "mock" };
}

async function readExternal<T>(url?: string, params?: Record<string, string | null | undefined>) {
  if (!url) return null;

  try {
    const target = new URL(url);
    Object.entries(params ?? {}).forEach(([key, value]) => {
      if (value) target.searchParams.set(key, value);
    });

    const response = await fetch(target, {
      cache: "no-store",
      headers: process.env.EXTERNAL_API_TOKEN
        ? { Authorization: `Bearer ${process.env.EXTERNAL_API_TOKEN}` }
        : undefined
    });

    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

async function readCache<T>(key: string) {
  const client = getRedis();
  if (!client) return null;

  try {
    const value = await client.get(key);
    return value ? (JSON.parse(value) as T) : null;
  } catch {
    return null;
  }
}

async function writeCache(key: string, value: unknown, ttlSeconds: number) {
  const client = getRedis();
  if (!client) return;

  try {
    await client.set(key, JSON.stringify(value), "EX", ttlSeconds);
  } catch {
    // Cache failures should never break the public page.
  }
}

function getRedis() {
  if (!process.env.REDIS_URL) return null;
  redis ??= new Redis(process.env.REDIS_URL, {
    lazyConnect: true,
    maxRetriesPerRequest: 1,
    enableOfflineQueue: false
  });
  return redis;
}

function getPool() {
  if (!process.env.DATABASE_URL) return null;
  pool ??= new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 4
  });
  return pool;
}

async function readMatchesFromDb(filters: ScoreFilters) {
  const client = getPool();
  if (!client) return [];

  try {
    const values: string[] = [];
    const clauses = [];
    if (filters.sport && filters.sport !== "전체") {
      values.push(filters.sport);
      clauses.push(`sport = $${values.length}`);
    }
    if (filters.status && filters.status !== "전체") {
      values.push(filters.status);
      clauses.push(`status = $${values.length}`);
    }

    const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
    const { rows } = await client.query(
      `SELECT id, sport, league, status, kickoff_at, home_team, away_team, home_score, away_score
       FROM sports_matches
       ${where}
       ORDER BY kickoff_at ASC
       LIMIT 80`,
      values
    );

    return rows.map((row) => ({
      id: String(row.id),
      sport: row.sport,
      league: row.league,
      status: normalizeStatus(row.status),
      kickoff: new Date(row.kickoff_at).toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" }),
      home: row.home_team,
      away: row.away_team,
      score: `${row.home_score} - ${row.away_score}`
    })) satisfies Match[];
  } catch {
    return [];
  }
}

async function readBaccaratFromDb() {
  const client = getPool();
  if (!client) return [];

  try {
    const { rows } = await client.query(
      `SELECT t.id, t.name, t.updated_at,
        COALESCE(array_agg(r.result ORDER BY r.round_no DESC) FILTER (WHERE r.result IS NOT NULL), ARRAY[]::text[]) AS results
       FROM baccarat_tables t
       LEFT JOIN LATERAL (
         SELECT result, round_no
         FROM baccarat_results
         WHERE table_id = t.id
         ORDER BY round_no DESC
         LIMIT 28
       ) r ON true
       GROUP BY t.id, t.name, t.updated_at
       ORDER BY t.name ASC
       LIMIT 40`
    );

    return rows.map((row) => {
      const results = (row.results as Array<"P" | "B" | "T">).slice(0, 28);
      const total = Math.max(results.length, 1);
      return {
        id: String(row.id),
        name: row.name,
        updatedAgo: formatAgo(row.updated_at),
        results,
        ratio: {
          player: Math.round((results.filter((item) => item === "P").length / total) * 100),
          banker: Math.round((results.filter((item) => item === "B").length / total) * 100),
          tie: Math.round((results.filter((item) => item === "T").length / total) * 100)
        }
      };
    }) satisfies BaccaratTable[];
  } catch {
    return [];
  }
}

async function readMiniGamesFromDb() {
  const client = getPool();
  if (!client) return [];

  try {
    const { rows } = await client.query(
      `SELECT m.id, m.name, m.family, m.cycle_seconds,
        COALESCE(p.pick_value, '-') AS system_pick,
        COALESCE(p.streak, 0) AS streak
       FROM minigames m
       LEFT JOIN LATERAL (
         SELECT pick_value, streak
         FROM minigame_picks
         WHERE game_id = m.id AND pick_type = 'system'
         ORDER BY created_at DESC
         LIMIT 1
       ) p ON true
       ORDER BY m.name ASC`
    );

    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      family: row.family,
      remainSeconds: Number(row.cycle_seconds),
      recent: [],
      systemPick: row.system_pick,
      publicPick: "-",
      streak: Number(row.streak)
    })) satisfies MiniGame[];
  } catch {
    return [];
  }
}

async function readPointFeedFromDb() {
  const client = getPool();
  if (!client) return [];

  try {
    const { rows } = await client.query(
      `SELECT COALESCE(u.nickname, 'member') AS user, p.action, p.points, p.created_at
       FROM point_logs p
       LEFT JOIN users u ON u.id = p.user_id
       ORDER BY p.created_at DESC
       LIMIT 20`
    );

    return rows.map((row) => ({
      user: row.user,
      action: row.action,
      points: Number(row.points),
      at: formatAgo(row.created_at)
    })) satisfies PointEvent[];
  } catch {
    return [];
  }
}

function applyScoreFilters(items: Match[], filters: ScoreFilters) {
  return items.filter((match) => {
    const sportOk = !filters.sport || filters.sport === "전체" || match.sport === filters.sport;
    const statusOk = !filters.status || filters.status === "전체" || match.status === filters.status;
    return sportOk && statusOk;
  });
}

function normalizeStatus(value: string): MatchStatus {
  if (["live", "playing", "in_progress", "진행중"].includes(value)) return "진행중";
  if (["finished", "ended", "end", "종료"].includes(value)) return "종료";
  return "대기중";
}

function formatAgo(value: string | Date) {
  const ms = Date.now() - new Date(value).getTime();
  const seconds = Math.max(Math.floor(ms / 1000), 1);
  if (seconds < 60) return `${seconds}초 전`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}분 전`;
  return `${Math.floor(minutes / 60)}시간 전`;
}
