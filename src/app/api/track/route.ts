import { eventSchema, recordEvent } from "@/lib/analytics";
import { isDatabaseConfigured } from "@/lib/mongodb";

/**
 * POST /api/track
 * A tracked page reports a view or a click here (see src/lib/analytics.ts).
 * Body: {"type":"view","path":"/save-the-date"} or {"type":"click","path":"/save-the-date","target":"google"}.
 * Always answers 204 so the page never waits on it or shows an error.
 */
export async function POST(request: Request) {
  const done = new Response(null, { status: 204 });
  if (!isDatabaseConfigured()) return done;

  // Only this site's own pages may report (a browser always says where a request comes from).
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== request.headers.get("host")) return done;
    } catch {
      return done;
    }
  }

  const text = await request.text().catch(() => "");
  if (!text || text.length > 500) return done;
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return done;
  }
  const event = eventSchema.safeParse(body);
  if (!event.success) return done;

  try {
    await recordEvent(event.data, request.headers);
  } catch (err) {
    console.error("analytics: could not record an event", err);
  }
  return done;
}
