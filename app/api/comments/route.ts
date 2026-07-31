import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));

  return NextResponse.json({
    ok: true,
    comment: {
      id: `comment-${Date.now()}`,
      ...body
    },
    awardedPoints: 20
  }, { status: 201 });
}
