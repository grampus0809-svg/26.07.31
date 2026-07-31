import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));

  return NextResponse.json({
    ok: true,
    prediction: {
      id: `prediction-${Date.now()}`,
      status: "pending",
      ...body
    },
    message: "무료 예측 참여가 접수되었습니다. 적중 시 내부 포인트만 지급됩니다."
  }, { status: 201 });
}
