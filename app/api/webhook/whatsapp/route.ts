import { NextRequest, NextResponse } from "next/server";
import { verifyWhatsAppSignature } from "@/lib/whatsapp/verifySignature";
import { rateLimit } from "@/lib/whatsapp/rateLimit";
import { handleIncomingText } from "@/lib/whatsapp/stateMachine";
import { sendWhatsAppMessage } from "@/lib/whatsapp/sendMessage";
export const runtime = "nodejs";
export async function GET(req: NextRequest) {
const url = new URL(req.url);
const mode = url.searchParams.get("hub.mode");
const token = url.searchParams.get("hub.verify_token");
const challenge = url.searchParams.get("hub.challenge");
if (mode === "subscribe" && token === process.env.WHATSAPP_VERIFY_TOKEN) {
return new NextResponse(challenge ?? "", { status: 200 });
  }
return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}
export async function POST(req: NextRequest) {
const ip = req.headers.get("x-forwarded-for") ?? "unknown";
if (!rateLimit(ip, 60, 60_000)) {
return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }
const raw = Buffer.from(await req.arrayBuffer());
const sig = req.headers.get("x-hub-signature-256") || "";
const ok = verifyWhatsAppSignature(raw, sig, process.env.META_APP_SECRET || "");
if (!ok) return NextResponse.json({ error: "Invalid signature" }, { status: 401 })
const payload = JSON.parse(raw.toString("utf8"));
const messages = payload?.entry?.[^9_0]?.changes?.[^9_0]?.value?.messages ?? [];
if (!messages.length) return NextResponse.json({ ok: true });
const message = messages[^9_0];
const from = message.from;
const type = message.type;
if (type !== "text") {
await sendWhatsAppMessage(from, "صحيحة إجابة وإرسال المتاحة بالخيارات اللتزام الرجاء .طلبك هم
return NextResponse.json({ ok: true });
  }
const reply = await handleIncomingText(from, message.text?.body ?? "");
await sendWhatsAppMessage(from, reply);
return NextResponse.json({ ok: true });
}
6) Notifications cron