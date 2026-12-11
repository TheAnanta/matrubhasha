import { ListObjectsV2Command, PutObjectCommand } from "@aws-sdk/client-s3";
import type { r2 } from "./r2";

// Each recording has a tiny empty index entry, stats/<id>_<seconds>, so totals
// come from listing names alone: no recording is ever opened to count it.
type Storage = NonNullable<ReturnType<typeof r2>>;
type Totals = { recordings: number; seconds: number };

const TTL = 60_000; // recount at most once a minute
let cache: (Totals & { at: number }) | null = null;

export async function totals({ client, bucket }: Storage): Promise<Totals> {
  if (!cache || Date.now() - cache.at > TTL) {
    let recordings = 0;
    let seconds = 0;
    let ContinuationToken: string | undefined;
    do {
      const page = await client.send(new ListObjectsV2Command({ Bucket: bucket, Prefix: "stats/", ContinuationToken }));
      for (const object of page.Contents ?? []) {
        recordings += 1;
        seconds += Number(object.Key?.split("_")[1]) || 0;
      }
      ContinuationToken = page.IsTruncated ? page.NextContinuationToken : undefined;
    } while (ContinuationToken);
    cache = { at: Date.now(), recordings, seconds };
  }
  return { recordings: cache.recordings, seconds: cache.seconds };
}

export async function index({ client, bucket }: Storage, id: string, seconds: number) {
  await client.send(new PutObjectCommand({ Bucket: bucket, Key: `stats/${id}_${seconds}`, Body: new Uint8Array(0), ContentLength: 0 }));
  cache = null; // so the new recording shows on the next request
}
