import { NextResponse } from "next/server";
import { currentUser } from "@/lib/cms/auth";
import {
  allDonations,
  DONATION_STATUSES,
  donationsToCsv,
  filterDonations,
  istDate,
  type DonationStatus,
} from "@/lib/donations";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });

  const url = new URL(request.url);
  const status = (DONATION_STATUSES.find((entry) => entry.value === url.searchParams.get("status"))?.value ??
    "all") as DonationStatus | "all";
  const from = /^\d{4}-\d{2}-\d{2}$/.test(url.searchParams.get("from") ?? "") ? url.searchParams.get("from")! : "";
  const to = /^\d{4}-\d{2}-\d{2}$/.test(url.searchParams.get("to") ?? "") ? url.searchParams.get("to")! : "";
  const query = (url.searchParams.get("q") ?? "").slice(0, 80);

  const records = filterDonations(await allDonations(), { query, status, from, to });
  const csv = donationsToCsv(records);
  const file = `anandam-donations-${istDate(new Date().toISOString())}.csv`;

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${file}"`,
      "Cache-Control": "no-store",
    },
  });
}
