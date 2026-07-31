import { NextResponse } from "next/server";
import { getPointFeed } from "@/lib/integrations";

export async function GET() {
  const result = await getPointFeed();

  return NextResponse.json({
    source: result.source,
    feed: result.feed,
    refreshedAt: new Date().toISOString()
  });
}
