import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));

  return NextResponse.json({
    ok: true,
    token: "mock-session-token",
    user: {
      id: "u-demo",
      nickname: body.nickname ?? "demo_user",
      points: 12450
    }
  });
}
