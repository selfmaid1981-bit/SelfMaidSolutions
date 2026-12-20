import { createHash, timingSafeEqual } from "node:crypto";
import { Buffer } from "node:buffer";

const queue = "selfmaid_cleaner_applications";
const kind = "cleaner_application";
const fieldLimits = { name: 250, email: 250, phone: 250, city: 250, experience: 2000 };
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function reply(status: number, body: unknown) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function matchesVerifier(supplied: string | null, expected: string) {
  if (!supplied || !/^[0-9a-f]{64}$/.test(supplied) || !/^[0-9a-f]{64}$/.test(expected)) return false;
  const observed = createHash("sha256").update(supplied).digest();
  return timingSafeEqual(observed, Buffer.from(expected, "hex"));
}

Deno.serve(async (request) => {
  if (request.method !== "POST") return reply(405, { error: "Method not allowed" });
  const intakeVerifier = Deno.env.get("SELFMAID_INTAKE_KEY_HASH");
  const projectUrl = Deno.env.get("SUPABASE_URL");
  const projectKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!intakeVerifier || !projectUrl || !projectKey) return reply(503, { error: "Application storage unavailable" });
  if (!matchesVerifier(request.headers.get("x-intake-key"), intakeVerifier)) return reply(401, { error: "Unauthorized" });

  let input;
  try {
    const raw = await request.text();
    if (raw.length > 12000) return reply(413, { error: "Request is too large" });
    input = JSON.parse(raw);
  } catch {
    return reply(400, { error: "Invalid request" });
  }

  const requestId = input?.requestId;
  const fields = input?.fields;
  if (input?.kind !== kind || typeof requestId !== "string" || !uuid.test(requestId) || fields?.contactAllowed !== true) {
    return reply(400, { error: "Invalid application or contact consent" });
  }

  const details: Record<string, string> = {};
  for (const [field, limit] of Object.entries(fieldLimits)) {
    const value = typeof fields[field] === "string" ? fields[field].trim() : "";
    if (!value || value.length > limit) return reply(400, { error: "Invalid application details" });
    details[field] = value;
  }
  details.email = details.email.toLowerCase();
  if (!emailPattern.test(details.email)) return reply(400, { error: "Invalid email address" });

  try {
    const endpoint = new URL("/rest/v1/" + queue, projectUrl);
    const headers = { apikey: projectKey, Authorization: "Bearer " + projectKey, "Content-Type": "application/json" };
    endpoint.searchParams.set("on_conflict", "request_id");
    endpoint.searchParams.set("select", "id");
    const inserted = await fetch(endpoint, {
      method: "POST",
      headers: { ...headers, Prefer: "resolution=ignore-duplicates,return=representation" },
      body: JSON.stringify({ request_id: requestId, ...details, contact_allowed: true }),
      signal: AbortSignal.timeout(7000),
    });
    if (!inserted.ok) throw new Error("Application insert failed");
    const [created] = await inserted.json();
    if (Number.isSafeInteger(created?.id) && created.id > 0) return reply(201, { id: created.id, requestId, kind });

    endpoint.searchParams.delete("on_conflict");
    endpoint.searchParams.set("request_id", "eq." + requestId);
    endpoint.searchParams.set("select", "id,name,email,phone,city,experience");
    const lookup = await fetch(endpoint, { headers, signal: AbortSignal.timeout(4000) });
    if (!lookup.ok) throw new Error("Application retry lookup failed");
    const [existing] = await lookup.json();
    if (!Number.isSafeInteger(existing?.id) || existing.id <= 0) throw new Error("Application receipt missing");
    if (Object.entries(details).some(([field, value]) => existing[field] !== value)) {
      return reply(409, { error: "Request ID already belongs to another submission" });
    }
    return reply(201, { id: existing.id, requestId, kind });
  } catch {
    return reply(503, { error: "Could not confirm application storage" });
  }
});
