export async function sendTemplateMessage(params: {
  to: string;
  name: string;
  languageCode?: string;
  components?: any[];
}) {
const token = process.env.WHATSAPP_API_TOKEN!;
const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID!;
const res = await fetch(`https://graph.facebook.com/v19.0/${phoneNumberId}/message
method: "POST",
headers: {
Authorization: `Bearer ${token}`,
"Content-Type": "application/json"
    },
body: JSON.stringify({
messaging_product: "whatsapp",
to: params.to,
type: "template",
template: {
name: params.name,
language: { code: params.languageCode ?? "ar" },
components: params.components ?? []
      }
    })
  });
if (!res.ok) throw new Error(await res.text());
return res.json();
}