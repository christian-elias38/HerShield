import { NextResponse } from "next/server";
import { getCurrentActor } from "@/lib/auth";

export async function GET() {
  const actor = getCurrentActor();
  return NextResponse.json({
    user: actor.user,
    mode: actor.user ? "authenticated" : "guest",
  });
}
