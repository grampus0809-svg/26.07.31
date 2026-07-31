import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));

  return NextResponse.json({
    ok: true,
    user: {
      id: "u-new",
      nickname: body.nickname ?? "new_member",
      points: 100
    }
  }, { status: 201 });
}
