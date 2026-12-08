import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { AGES, CONSENT_PUBLIC, CONSENT_REQUIRED, CONSENT_VERSION, GENDERS, PROMPTS } from "../../../lib/consent";

export const runtime = "nodejs";

const MAX_BYTES = 6 * 1024 * 1024; // about 3 minutes of compressed audio, with room to spare
const TYPES: Record<string, string> = { "audio/webm": "webm", "audio/mp4": "m4a", "audio/ogg": "ogg" };

const fail = (error: string, status: number) => Response.json({ error }, { status });

function r2() {
  const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET } = process.env;
  if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY || !R2_BUCKET) return null;
  const client = new S3Client({
    region: "auto",
    endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY },
  });
  return { client, bucket: R2_BUCKET };
}

export async function POST(request: Request) {
  const storage = r2();
  if (!storage) return fail("We are not accepting recordings yet. Nothing was saved.", 503);

  const form = await request.formData().catch(() => null);
  if (!form) return fail("Something was wrong with the upload. Please try again.", 400);

  const audio = form.get("audio");
  const field = (name: string) => String(form.get(name) ?? "").trim();

  if (field("consent") !== "yes") return fail("Please agree to the consent statement before sending.", 400);
  if (!(audio instanceof Blob) || audio.size === 0) return fail("The recording is empty. Please record again.", 400);
  if (audio.size > MAX_BYTES) return fail("The recording is too long. Please keep it under 3 minutes.", 413);

  const ext = TYPES[audio.type.split(";")[0]];
  if (!ext) return fail("This audio format is not supported.", 415);

  const prompt = PROMPTS.find((p) => p.id === field("promptId"));
  const age = field("age");
  const gender = field("gender");
  const district = field("district").slice(0, 80);
  const firstLanguage = field("firstLanguage") === "Other" ? "Other" : "Telugu";
  if (!prompt || !AGES.includes(age) || !GENDERS.includes(gender) || !district) {
    return fail("Please fill in the details before recording.", 400);
  }

  const id = crypto.randomUUID();
  const key = `recordings/${new Date().toISOString().slice(0, 10)}/${id}`;
  const publicDataset = field("publicDataset") === "yes";

  // No IP address or name is stored.
  const record = {
    id,
    receivedAt: new Date().toISOString(),
    audioKey: `${key}.${ext}`,
    mimeType: audio.type,
    bytes: audio.size,
    seconds: Number(field("seconds")) || null,
    prompt,
    speaker: { age, gender, district, firstLanguage },
    consent: {
      version: CONSENT_VERSION,
      required: CONSENT_REQUIRED,
      publicDataset,
      publicDatasetText: publicDataset ? CONSENT_PUBLIC : null,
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
    return fail("We could not save your recording. Please try again later.", 502);
  }

  return Response.json({ id });
}
