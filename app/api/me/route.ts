import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    user: {
      id: "u-demo",
      nickname: "demo_user",
      role: "member",
      points: 12450,
      unreadNotifications: 3
    }
  });
}
