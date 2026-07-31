import { NextRequest, NextResponse } from "next/server";
import { getScoreData } from "@/lib/integrations";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const result = await getScoreData({
    date: searchParams.get("date"),
    sport: searchParams.get("sport"),
    status: searchParams.get("status")
  });

  return NextResponse.json({
    source: result.source,
    fallback: "데이터 수집 실패 시 마지막 정상 데이터가 반환됩니다.",
    matches: result.matches,
    refreshedAt: new Date().toISOString()
  });
}
