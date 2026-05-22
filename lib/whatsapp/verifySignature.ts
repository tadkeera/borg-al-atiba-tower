import crypto from "crypto";
export function verifyWhatsAppSignature(body: Buffer, signature: string, secret: str
const expected = crypto.createHmac("sha256", secret).update(body).digest("hex");
const received = signature.replace("sha256=", "");
if (!received) return false;
if (expected.length !== received.length) return false;
return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(received));
}