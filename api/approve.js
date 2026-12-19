export default async function handler(req, res) {
if (req.method !== "POST") {
return res.status(405).json({ error: "Method not allowed" });
}

const body = typeof req.body === "string" ? JSON.parse(req.body  "{}") : (req.body  {});
const { paymentId } = body;

if (!paymentId) {
return res.status(400).json({ error: "paymentId is required" });
}

const apiKey = process.env.PI_SECRET_KEY;
if (!apiKey) {
return res.status(500).json({ error: "PI_SECRET_KEY is not configured" });
}

try {
const response = await fetch(
https://api.minepi.com/v2/payments/${encodeURIComponent(paymentId)}/approve,
{
method: "POST",
headers: {
Authorization: Key ${apiKey},
"Content-Type": "application/json",
},
}
);

const text = await response.text();
try {
  return res.status(response.status).json(JSON.parse(text));
} catch {
  return res.status(response.status).send(text);
}
} catch (err) {
return res.status(500).json({ error: "Approve request failed", details: err.message });
}
}
