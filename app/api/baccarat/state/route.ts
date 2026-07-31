import { NextResponse } from "next/server";
import { getBaccaratState } from "@/lib/integrations";

export async function GET() {
  const result = await getBaccaratState();

  return NextResponse.json({
    source: result.source,
    tables: result.tables,
    refreshedAt: new Date().toISOString()
  });
}
