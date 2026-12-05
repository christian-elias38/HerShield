import { NextRequest, NextResponse } from "next/server";
import { getCurrentActor } from "@/lib/auth";
import { computeAnalytics, Timeframe } from "@/lib/analytics";

export async function GET(req: NextRequest) {
  try {
    const actor = getCurrentActor();
    const tfParam = req.nextUrl.searchParams.get("timeframe");
    const timeframe: Timeframe = tfParam === "week" || tfParam === "month" ? tfParam : "all";
    const snapshot = computeAnalytics(actor.ownerKey, timeframe);
    return NextResponse.json(snapshot);
  } catch {
    return NextResponse.json({ error: "Unable to load analytics." }, { status: 500 });
  }
}
