import { NextRequest, NextResponse } from "next/server";

const allowedHosts = ["images.unsplash.com", "cdn.pixabay.com", "media.giphy.com"];

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get("url");
  if (!url) {
    return NextResponse.json({ error: "url is required" }, { status: 400 });
  }

  const target = new URL(url);
  if (!allowedHosts.some((host) => target.hostname.endsWith(host))) {
    return NextResponse.json({ error: "host is not allowed" }, { status: 403 });
  }

  return NextResponse.redirect(target);
}
