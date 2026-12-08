// Form submissions are forwarded to a webhook (for example a Google Sheet).
// Errors are returned as short codes; the page shows them in the reader's language.
import { protect } from "../../../lib/protect";

const KINDS = ["problem", "support", "other"];
const ROLES = ["developer", "funder", "partner", "supporter"];
const LIMITS = { name: 100, contact: 150, place: 100, message: 3000 };

const fail = (error: string, status: number) => Response.json({ error }, { status });

function validate(body: Record<string, unknown>): Record<string, string> | string {
  const lang = body.lang === "te" ? "te" : "en";

  // Get-updates sign-up: just an email and a role.
  if (body.kind === "updates") {
    const email = String(body.email ?? "").trim();
    if (email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "email";
    const role = ROLES.includes(String(body.role)) ? String(body.role) : "supporter";
    return { kind: "updates", email, role, lang };
  }

  if (!KINDS.includes(String(body.kind))) return "invalid";
  const entry: Record<string, string> = { kind: String(body.kind), lang };
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = String(body[key] ?? "").trim();
    if (value.length > max || (!value && key !== "place")) return "invalid";
    entry[key] = value;
  }
  return entry;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("invalid", 400);

  // Honeypot: a field people never see. Bots fill it in; pretend it worked.
  if (body.website) return Response.json({ ok: true });

  const blocked = await protect(request, "submit", String(body.turnstile ?? ""));
  if (blocked) return fail(blocked.error, blocked.status);
  if (body.consent !== "on") return fail("invalid", 400);

  const entry = validate(body);
  if (typeof entry === "string") return fail(entry, 400);

  const url = process.env.FORM_WEBHOOK_URL;
  if (!url) return fail("closed", 503);

  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ...entry, receivedAt: new Date().toISOString() }),
  }).catch(() => null);

  if (!res?.ok) return fail("server", 502);
  return Response.json({ ok: true });
}
