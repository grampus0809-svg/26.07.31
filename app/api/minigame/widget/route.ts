import { NextResponse } from "next/server";
import { getMiniGameWidget } from "@/lib/integrations";

export async function GET() {
  const result = await getMiniGameWidget();

  return NextResponse.json({
    source: result.source,
    games: result.games,
    refreshedAt: new Date().toISOString()
  });
}
