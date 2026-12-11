import { r2 } from "../../../lib/r2";
import { totals } from "../../../lib/stats";

export const runtime = "nodejs";

// Public totals only: how many recordings and how many seconds. No IDs or details.
export async function GET() {
  const storage = r2();
  if (!storage) return Response.json({ error: "closed" }, { status: 503 });
  try {
    return Response.json(await totals(storage));
  } catch {
    return Response.json({ error: "server" }, { status: 502 });
  }
}
