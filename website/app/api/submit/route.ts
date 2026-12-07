const KINDS = ["problem", "voice", "support"];
const LIMITS = { name: 100, contact: 150, place: 100, message: 3000 };

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || !KINDS.includes(body.kind) || body.consent !== "on") {
    return fail("Please fill in the form and tick the consent box.", 400);
  }

  const entry: Record<string, string> = { kind: body.kind };
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = String(body[key] ?? "").trim();
    if (value.length > max || (!value && key !== "place")) {
      return fail(`Please check the ${key} field.`, 400);
    }
    entry[key] = value;
  }

  const url = process.env.FORM_WEBHOOK_URL;
  if (!url) return fail("We are not accepting submissions yet. Nothing was saved.", 503);

  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ...entry, receivedAt: new Date().toISOString() }),
  }).catch(() => null);

  if (!res?.ok) return fail("Something went wrong on our side. Please try again later.", 502);
  return Response.json({ ok: true });
}
