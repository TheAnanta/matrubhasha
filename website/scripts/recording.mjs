#!/usr/bin/env node
// Find or delete a voice recording by the ID the speaker was shown.
//
//   npm run recording -- find   <recording-id>
//   npm run recording -- delete <recording-id>          (asks before deleting)
//   npm run recording -- delete <recording-id> --yes    (no question)
//
// Reads the R2 keys from .env.local. Deleting removes the audio and its details,
// then writes a small note to deletions/<id>.json (the ID and the time only, no
// personal data), so the recording can be left out of any copy of the data
// taken before it was deleted.

import { createInterface } from "node:readline/promises";
import {
  S3Client, ListObjectsV2Command, GetObjectCommand, DeleteObjectsCommand, PutObjectCommand,
} from "@aws-sdk/client-s3";

const [command, id, flag] = process.argv.slice(2);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

if (!["find", "delete"].includes(command) || !UUID.test(id ?? "")) {
  console.log("Usage: npm run recording -- find|delete <recording-id> [--yes]");
  process.exit(1);
}

const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET } = process.env;
if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY || !R2_BUCKET) {
  console.log("The R2_ keys are missing. Put them in .env.local.");
  process.exit(1);
}

const s3 = new S3Client({
  region: "auto",
  endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: { accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY },
});

// Recordings live at recordings/<date>/<id>.<ext>. The date is not in the ID,
// so look through the recordings for files named after it.
async function findKeys(recordingId) {
  const keys = [];
  let ContinuationToken;
  do {
    const page = await s3.send(new ListObjectsV2Command({ Bucket: R2_BUCKET, Prefix: "recordings/", ContinuationToken }));
    for (const o of page.Contents ?? []) {
      if (o.Key.split("/").pop().startsWith(recordingId + ".")) keys.push(o.Key);
    }
    ContinuationToken = page.IsTruncated ? page.NextContinuationToken : undefined;
  } while (ContinuationToken);
  return keys;
}

const id_ = id.toLowerCase();
const keys = await findKeys(id_);
if (keys.length === 0) {
  console.log(`No recording found with ID ${id_}.`);
  process.exit(command === "find" ? 1 : 0);
}

const jsonKey = keys.find((k) => k.endsWith(".json"));
if (jsonKey) {
  const body = await (await s3.send(new GetObjectCommand({ Bucket: R2_BUCKET, Key: jsonKey }))).Body.transformToString();
  const r = JSON.parse(body);
  console.log(`Recording ${r.id}`);
  console.log(`  received:  ${r.receivedAt}`);
  console.log(`  topic:     ${r.prompt?.en ?? r.prompt?.id}`);
  console.log(`  length:    ${r.seconds ?? "?"} s, ${r.bytes} bytes`);
  console.log(`  speaker:   ${r.speaker?.age}, ${r.speaker?.gender}, ${r.speaker?.district}, ${r.speaker?.firstLanguage}`);
  console.log(`  consent:   version ${r.consent?.version} (${r.consent?.language ?? "en"}), public dataset: ${r.consent?.publicDataset ? "yes" : "no"}`);
}
console.log("Files:");
keys.forEach((k) => console.log("  " + k));

if (command === "find") process.exit(0);

if (flag !== "--yes") {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await rl.question(`Delete these ${keys.length} files for good? Type "delete" to confirm: `);
  rl.close();
  if (answer.trim() !== "delete") {
    console.log("Nothing deleted.");
    process.exit(0);
  }
}

await s3.send(new DeleteObjectsCommand({ Bucket: R2_BUCKET, Delete: { Objects: keys.map((Key) => ({ Key })) } }));
await s3.send(new PutObjectCommand({
  Bucket: R2_BUCKET,
  Key: `deletions/${id_}.json`,
  Body: JSON.stringify({ id: id_, deletedAt: new Date().toISOString() }),
  ContentType: "application/json",
}));
const left = await findKeys(id_);
console.log(left.length ? `Warning: ${left.length} files are still there.` : `Deleted. Logged at deletions/${id_}.json.`);
