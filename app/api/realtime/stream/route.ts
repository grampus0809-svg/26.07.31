import { NextRequest } from "next/server";
import {
  getBaccaratState,
  getMiniGameWidget,
  getPointFeed,
  getScoreData
} from "@/lib/integrations";

export const dynamic = "force-dynamic";

const topicIntervals = {
  score: 15000,
  baccarat: 8000,
  minigame: 12000,
  points: 10000
} as const;

type Topic = keyof typeof topicIntervals;

export async function GET(request: NextRequest) {
  const topics = parseTopics(request.nextUrl.searchParams.get("topics"));
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    start(controller) {
      const send = async (topic: Topic) => {
        const payload = await buildPayload(topic);
        controller.enqueue(encoder.encode(`event: ${topic}\n`));
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
      };

      topics.forEach((topic) => {
        send(topic);
        const timer = setInterval(() => send(topic), topicIntervals[topic]);
        request.signal.addEventListener("abort", () => clearInterval(timer));
      });

      const heartbeat = setInterval(() => {
        controller.enqueue(encoder.encode(`event: heartbeat\ndata: ${Date.now()}\n\n`));
      }, 25000);
      request.signal.addEventListener("abort", () => {
        clearInterval(heartbeat);
        controller.close();
      });
    }
  });

  return new Response(stream, {
    headers: {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": "no-cache, no-transform",
      connection: "keep-alive"
    }
  });
}

function parseTopics(value: string | null) {
  const requested = value?.split(",").filter(Boolean) as Topic[] | undefined;
  const valid = requested?.filter((topic) => topic in topicIntervals);
  return valid?.length ? valid : (Object.keys(topicIntervals) as Topic[]);
}

async function buildPayload(topic: Topic) {
  if (topic === "score") return getScoreData();
  if (topic === "baccarat") return getBaccaratState();
  if (topic === "minigame") return getMiniGameWidget();
  return getPointFeed();
}
