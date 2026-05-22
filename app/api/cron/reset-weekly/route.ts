import { NextResponse } from "next/server";
export const runtime = "nodejs";
export async function GET() {
return NextResponse.json({ ok: true, action: "reset_weekly_capacities" });
}
8) Dashboard layout