import { PutObjectCommand } from "@aws-sdk/client-s3";
import { AGES, CONSENT, CONSENT_VERSION, GENDERS, PROMPTS } from "../../../lib/consent";
import { protect } from "../../../lib/protect";
import { r2 } from "../../../lib/r2";
import { index } from "../../../lib/stats";

export const runtime = "nodejs";

const MAX_BYTES = 12 * 1024 * 1024; // 5 minutes even at a browser's higher quality settings
const TYPES: Record<string, string> = { "audio/webm": "webm", "audio/mp4": "m4a", "audio/ogg": "ogg" };

// Errors are short codes; the page shows them in the reader's language.
const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const storage = r2();
  if (!storage) return fail("closed", 503);

  const form = await request.formData().catch(() => null);
  if (!form) return fail("invalid", 400);

  const audio = form.get("audio");
  const field = (name: string) => String(form.get(name) ?? "").trim();

  const blocked = await protect(request, "recordings", field("turnstile"));
  if (blocked) return fail(blocked.error, blocked.status);

  if (field("consent") !== "yes") return fail("consent", 400);
  if (!(audio instanceof Blob) || audio.size === 0) return fail("empty", 400);
  if (audio.size > MAX_BYTES) return fail("too_long", 413);

  const ext = TYPES[audio.type.split(";")[0]];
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
  const countedSeconds = Math.max(0, Math.floor(Math.min(Number(field("seconds")) || 0, 300, audio.size / 3000)));

  // No IP address or name is stored.
  const record = {
    id,
    receivedAt: new Date().toISOString(),
    audioKey: `${key}.${ext}`,
    mimeType: audio.type,
    bytes: audio.size,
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

  try {
    await storage.client.send(new PutObjectCommand({
      Bucket: storage.bucket, Key: `${key}.${ext}`, Body: new Uint8Array(await audio.arrayBuffer()), ContentType: audio.type,
    }));
    await storage.client.send(new PutObjectCommand({
      Bucket: storage.bucket, Key: `${key}.json`, Body: JSON.stringify(record, null, 2), ContentType: "application/json",
    }));
  } catch {
    return fail("server", 502);
  }

  // The recording is already safe, so a counting failure must not fail the upload.
  // "npm run recording -- reindex" repairs any missed count.
  await index(storage, id, countedSeconds).catch(() => {});

  return Response.json({ id });
}
