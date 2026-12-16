import { NextResponse } from "next/server";
import { hubCauseOptions, hubGiveOptions, type HubCauseId, type HubGiveId } from "@/content/involve";
import { matchHubRoutes } from "@/lib/hub";

export const dynamic = "force-dynamic";

/**
 * Matches a visitor's offer ("what I can give") against the Trust's routes.
 * Reads only — no store, no personal data — so it is safe to call on every
 * chip change and can be cached by nothing but the browser tab.
 */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const give = params.get("give") ?? "";
  const cause = params.get("cause") ?? "";

  const giveOk = hubGiveOptions.some((option) => option.id === give);
  const causeOk = hubCauseOptions.some((option) => option.id === cause);

  if (!giveOk || !causeOk) {
    return NextResponse.json(
      {
        error: {
          code: "invalid_selection",
          message: "Pick one way to give and one place for it to go.",
        },
      },
      { status: 400, headers: { "cache-control": "no-store" } },
    );
  }

  const giveId = give as HubGiveId;
  const causeId = cause as HubCauseId;
  const { matches, nearby } = matchHubRoutes(giveId, causeId);

  return NextResponse.json(
    {
      query: { give: giveId, cause: causeId },
      matches,
      nearby,
    },
    { headers: { "cache-control": "no-store" } },
  );
}
