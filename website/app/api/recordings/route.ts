import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { AGES, CONSENT, CONSENT_VERSION, GENDERS, PROMPTS } from "../../../lib/consent";
import { protect } from "../../../lib/protect";
import { r2 } from "../../../lib/r2";

export const runtime = "nodejs";

const MAX_BYTES = 12 * 1024 * 1024; // 5 minutes even at a browser's higher quality settings
const LINK_SECONDS = 10 * 60; // how long the one-time upload link works
const TYPES: Record<string, string> = { "audio/webm": "webm", "audio/mp4": "m4a", "audio/ogg": "ogg" };

// Errors are short codes; the page shows them in the reader's language.
const fail = (error: string, status: number) => Response.json({ error }, { status });

// Step 1 of an upload. Checks consent and details, then returns a one-time link
// the browser uses to send the audio straight to R2, so it never passes through
// this server. Step 2 is ./complete.
export async function POST(request: Request) {
  const storage = r2();
  if (!storage) return fail("closed", 503);

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("invalid", 400);
  const field = (name: string) => String(body[name] ?? "").trim();

  const blocked = await protect(request, "recordings", field("turnstile"));
  if (blocked) return fail(blocked.error, blocked.status);

  const type = field("type");
  const size = Number(body.size);
  if (field("consent") !== "yes") return fail("consent", 400);
  if (!Number.isInteger(size) || size <= 0) return fail("empty", 400);
  if (size > MAX_BYTES) return fail("too_long", 413);

  const ext = TYPES[type.split(";")[0]];
  if (!ext) return fail("format", 415);

  const prompt = PROMPTS.find((p) => p.id === field("promptId"));
  const age = field("age");
  const gender = field("gender");
  const district = field("district").slice(0, 80);
  const firstLanguage = field("firstLanguage") === "Other" ? "Other" : "Telugu";
  if (!prompt || !AGES.includes(age) || !GENDERS.includes(gender) || !district) {
    return fail("details", 400);
  }

  const id = crypto.randomUUID();
  const key = `recordings/${new Date().toISOString().slice(0, 10)}/${id}`;
  const publicDataset = field("publicDataset") === "yes";
  const lang = field("lang") === "te" ? "te" : "en";
  const wording = CONSENT[lang];

  // The length comes from the browser, so cap it: 5 minutes at most, and never
  // more than the file size could hold (browsers record well over 3 KB per second).
  const countedSeconds = Math.max(0, Math.floor(Math.min(Number(field("seconds")) || 0, 300, size / 3000)));

  // No IP address or name is stored.
  const record = {
    id,
    receivedAt: new Date().toISOString(),
    audioKey: `${key}.${ext}`,
    mimeType: type,
    bytes: size,
    seconds: Number(field("seconds")) || null,
    countedSeconds,
    prompt,
    speaker: { age, gender, district, firstLanguage },
    consent: {
      version: CONSENT_VERSION,
      language: lang,
      required: wording.required,
      publicDataset,
      publicDatasetText: publicDataset ? wording.public : null,
    },
  };

  // Both wait under pending/ until the upload is confirmed.
  try {
    await storage.client.send(new PutObjectCommand({
      Bucket: storage.bucket, Key: `pending/${id}.json`, Body: JSON.stringify(record, null, 2), ContentType: "application/json",
    }));
    // The link works for this one file name, type and exact size.
    const uploadUrl = await getSignedUrl(
      storage.client,
      new PutObjectCommand({ Bucket: storage.bucket, Key: `pending/${id}.audio`, ContentType: type, ContentLength: size }),
      { expiresIn: LINK_SECONDS, signableHeaders: new Set(["content-type", "content-length"]) },
    );
    return Response.json({ id, uploadUrl });
  } catch {
    return fail("server", 502);
  }
}
