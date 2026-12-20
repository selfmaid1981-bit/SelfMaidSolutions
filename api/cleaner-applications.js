const fieldLimits = { name: 250, email: 250, phone: 250, city: 250, experience: 2000 };
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default async function receiveApplication(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }

  let body;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch {
    return res.status(400).json({ error: "Check your application details." });
  }

  if (typeof body?.requestId !== "string" || !uuid.test(body.requestId) || body.contactAllowed !== true) {
    return res.status(400).json({ error: "Check your application details and contact consent." });
  }
  const fields = { contactAllowed: true };
  for (const [name, limit] of Object.entries(fieldLimits)) {
    const value = typeof body[name] === "string" ? body[name].trim() : "";
    if (!value || value.length > limit) {
      return res.status(400).json({ error: "Check your application details." });
    }
    fields[name] = value;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return res.status(400).json({ error: "Enter a valid email address." });
  }

  const requestId = body.requestId;
  const kind = "cleaner_application";
  try {
    const url = new URL(process.env.SELFMAID_INTAKE_URL);
    const key = process.env.SELFMAID_INTAKE_KEY;
    if (!key || url.protocol !== "https:") throw new Error("Application intake is unavailable");
    const response = await fetch(url, {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(12000),
      headers: { "Content-Type": "application/json", "x-intake-key": key },
      body: JSON.stringify({ requestId, kind, fields }),
    });
    if (response.status !== 201) throw new Error("Application intake failed");
    const receipt = await response.json();
    if (receipt.kind !== kind || receipt.requestId !== requestId || !Number.isSafeInteger(receipt.id) || receipt.id <= 0) {
      throw new Error("Application receipt did not match");
    }
    return res.status(201).json({ success: true, leadId: String(receipt.id) });
  } catch {
    return res.status(503).json({ error: "We couldn’t confirm your application." });
  }
}
