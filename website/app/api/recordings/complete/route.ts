import { CopyObjectCommand, DeleteObjectsCommand, GetObjectCommand, HeadObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { sameOrigin } from "../../../../lib/protect";
import { r2 } from "../../../../lib/r2";
import { index } from "../../../../lib/stats";

export const runtime = "nodejs";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const fail = (error: string, status: number) => Response.json({ error }, { status });

// Step 2 of an upload: once the audio has arrived, move it from pending/ into
// recordings/ and count it. Only whoever started the upload knows the ID.
export async function POST(request: Request) {
  const storage = r2();
  if (!storage) return fail("closed", 503);
  if (!sameOrigin(request)) return fail("forbidden", 403);

  const body = await request.json().catch(() => null);
  const id = String(body?.id ?? "");
  if (!UUID.test(id)) return fail("invalid", 400);

  const { client, bucket: Bucket } = storage;
  const note = `pending/${id}.json`;
  const audio = `pending/${id}.audio`;

  try {
    const saved = await client.send(new GetObjectCommand({ Bucket, Key: note }));
    const record = JSON.parse(await saved.Body!.transformToString());

    const uploaded = await client.send(new HeadObjectCommand({ Bucket, Key: audio }));
    if (uploaded.ContentLength !== record.bytes) return fail("empty", 400);

    await client.send(new CopyObjectCommand({ Bucket, CopySource: `${Bucket}/${audio}`, Key: record.audioKey }));
    await client.send(new PutObjectCommand({
      Bucket, Key: record.audioKey.replace(/\.[^.]+$/, ".json"), Body: JSON.stringify(record, null, 2), ContentType: "application/json",
    }));

    // The recording is safe now, so tidying and counting must not fail the upload.
    await client.send(new DeleteObjectsCommand({ Bucket, Delete: { Objects: [{ Key: note }, { Key: audio }] } })).catch(() => {});
    await index(storage, id, record.countedSeconds).catch(() => {}); // "reindex" repairs a miss
    return Response.json({ id });
  } catch {
    return fail("server", 502);
  }
}
