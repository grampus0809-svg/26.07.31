import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const payload = await request.json().catch(() => ({}));

  return NextResponse.json({
    ok: true,
    stored: false,
    message: "Mock endpoint. PostgreSQL page_views 저장과 Redis 큐 적재 지점입니다.",
    payload
  });
}
