import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));

  return NextResponse.json({
    ok: true,
    post: {
      id: `post-${Date.now()}`,
      ...body
    }
  }, { status: 201 });
}
