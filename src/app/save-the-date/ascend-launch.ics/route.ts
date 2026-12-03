import { getSiteContent } from "@/content";
import { isPageOff } from "@/content/visibility";
import { eventDetails } from "../event";

/** The calendar file behind the Apple button (and desktop Outlook): built from the editable event. */
export async function GET() {
  const c = await getSiteContent();
  // Switched off with the Save the date page.
  if (isPageOff(c, "save-the-date")) return new Response("Not found", { status: 404 });
  const { saveTheDate } = c;
  return new Response(eventDetails(saveTheDate.event).ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="ascend-launch.ics"',
    },
  });
}
