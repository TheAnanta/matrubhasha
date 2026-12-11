// Spam protection shared by the upload and form routes. Three layers:
//
// 1. Origin check: browsers send an Origin header, and it must be this site.
//    Stops other websites from posting to our API from their pages.
// 2. Rate limit per IP address, kept only in memory and never stored.
//    Best effort: on a host that runs many short-lived server copies
//    (serverless), each copy counts separately. Turnstile is the real gate there.
// 3. Cloudflare Turnstile, a free, mostly invisible "are you human" check.
//    Turned on by setting TURNSTILE_SECRET_KEY and NEXT_PUBLIC_TURNSTILE_SITE_KEY.

type Limit = { windowMs: number; max: number };

const LIMITS: Record<string, Limit[]> = {
  // A person might record a few topics in a row, but not dozens.
  recordings: [{ windowMs: 10 * 60_000, max: 6 }, { windowMs: 24 * 3_600_000, max: 30 }],
  submit: [{ windowMs: 10 * 60_000, max: 5 }, { windowMs: 24 * 3_600_000, max: 20 }],
};

const hits = new Map<string, number[]>();
let lastSweep = Date.now();

function clientIp(request: Request) {
  const h = request.headers;
  return (
    h.get("cf-connecting-ip") ??
    h.get("x-real-ip") ??
    h.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown"
  );
}

export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true; // not sent by a browser form; the other checks still apply
  let host: string;
  try { host = new URL(origin).host; } catch { return false; }
  const allowed = [request.headers.get("x-forwarded-host"), request.headers.get("host")];
  try { allowed.push(new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "").host); } catch {}
  return allowed.includes(host);
}

function overLimit(bucket: string, ip: string) {
  const now = Date.now();
  const rules = LIMITS[bucket];
  const longest = Math.max(...rules.map((r) => r.windowMs));

  // Forget old entries now and then so memory stays small.
  if (now - lastSweep > 10 * 60_000) {
    lastSweep = now;
    for (const [key, times] of hits) if (now - times[times.length - 1] > longest) hits.delete(key);
  }

  const key = `${bucket}:${ip}`;
  const times = (hits.get(key) ?? []).filter((t) => now - t < longest);
  if (rules.some((r) => times.filter((t) => now - t < r.windowMs).length >= r.max)) {
    hits.set(key, times);
    return true;
  }
  times.push(now);
  hits.set(key, times);
  return false;
}

async function humanCheck(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured yet
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip !== "unknown") body.set("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body }).catch(() => null);
  const data = await res?.json().catch(() => null);
  return data?.success === true;
}

// Returns an error code to send back, or null if the request may go ahead.
export async function protect(request: Request, bucket: "recordings" | "submit", token: string) {
  if (!sameOrigin(request)) return { error: "forbidden", status: 403 };
  const ip = clientIp(request);
  if (overLimit(bucket, ip)) return { error: "rate", status: 429 };
  if (!(await humanCheck(token, ip))) return { error: "verify", status: 403 };
  return null;
}
