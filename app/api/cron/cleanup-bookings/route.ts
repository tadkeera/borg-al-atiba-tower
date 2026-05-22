import { NextResponse } from "next/server";
export const runtime = "nodejs";
export async function GET() {
return NextResponse.json({ ok: true, action: "cancel_expired_pending_bookings" })
}