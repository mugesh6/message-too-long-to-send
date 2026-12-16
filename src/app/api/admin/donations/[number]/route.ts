import { fail, guard, isResponse, ok, readJson } from "@/lib/cms/http";
import { DONATION_STATUSES, setDonationStatus, setReceiptNumber, type DonationStatus } from "@/lib/donations";
import { sendDonorAcknowledgement } from "@/lib/donor-mail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATUS_VALUES = DONATION_STATUSES.map((entry) => entry.value);

export async function PATCH(request: Request, { params }: { params: Promise<{ number: string }> }) {
  const user = await guard(request, "editor");
  if (isResponse(user)) return user;

  const number = Number((await params).number);
  if (!Number.isInteger(number) || number <= 0) return fail("That donation number is not valid.", 422);

  const body = await readJson(request);
  if (!body) return fail("The request could not be read.", 422);

  const actor = `${user.username} (${user.role})`;
  let updated = null;

  if (body.status !== undefined) {
    const status = String(body.status) as DonationStatus;
    if (!STATUS_VALUES.includes(status)) return fail("That is not a payment status this register knows.", 422);
    updated = await setDonationStatus(number, status, actor, String(body.note ?? "").slice(0, 200));
    if (!updated) return fail("That donation is not in the register.", 404);
  }

  if (body.receiptNo !== undefined) {
    updated = await setReceiptNumber(number, String(body.receiptNo).trim().slice(0, 40), actor);
    if (!updated) return fail("That donation is not in the register.", 404);
  }

  if (updated && updated.status === "success") {
    // A gift the desk confirms by hand gets the same thank-you note as an online one.
    await sendDonorAcknowledgement(updated.orderId).catch(() => false);
  }

  if (!updated) return fail("Nothing to change.", 422);
  return ok({ ok: true, donation: updated });
}
