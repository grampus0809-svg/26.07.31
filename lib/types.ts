export type MatchStatus = "대기중" | "진행중" | "종료";

export type Match = {
  id: string;
  sport: string;
  league: string;
  status: MatchStatus;
  kickoff: string;
  home: string;
  away: string;
  score: string;
};

export type AnalysisPost = {
  id: string;
  slug: string;
  sport: string;
  league: string;
  kickoff: string;
  home: string;
  away: string;
  comments: number;
  title: string;
  summary: string;
};

export type SlotGame = {
  code: string;
  name: string;
  vendor: string;
  rtp: string;
  volatility: string;
  maxWin: string;
  color: string;
};

export type BaccaratTable = {
  id: string;
  name: string;
  updatedAgo: string;
  results: Array<"P" | "B" | "T">;
  ratio: {
    player: number;
    banker: number;
    tie: number;
  };
};

export type CommunityPost = {
  id: string;
  category: "humor" | "gif" | "warning";
  title: string;
  views: number;
  comments: number;
  createdAt: string;
  thumb: string;
};

export type MiniGame = {
  id: string;
  name: string;
  family: string;
  remainSeconds: number;
  recent: string[];
  systemPick: string;
  publicPick: string;
  streak: number;
};

export type PointEvent = {
  user: string;
  action: string;
  points: number;
  at: string;
};
