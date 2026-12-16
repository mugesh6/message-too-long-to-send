// The thank-you note a donor gets once CCAvenue confirms the money.
// Kept apart from mail.ts so the wording lives beside the donation record.

import { ORG } from "@/content/site";
import { claimAcknowledgement, type Donation } from "@/lib/donations";
import { sendMail } from "@/lib/cms/mail";

export function acknowledgementText(record: Donation) {
  const amount = record.amount.toLocaleString("en-IN");
  return [
    `Dear ${record.name},`,
    "",
    `Thank you for your gift of Rs ${amount} to Anandam Trust, towards ${record.cause} — ${record.scheme}.`,
    "",
    `Your reference is ${record.receiptNo || record.orderId}. Please keep it for your records.`,
    record.pan ? `PAN given for the 80G receipt: ${record.pan}.` : "If you would like an 80G receipt, reply with your PAN.",
    "",
    "The money is used for the work you chose: the home, the school, the clinic, the kitchen, the goshala or the training centre.",
    "An 80G receipt is issued from the office; if you sent a PAN it can be emailed to you, otherwise it is posted to the address you gave.",
    "",
    "With gratitude,",
    "The team at Anandam Trust",
    `${ORG.address.line1}, ${ORG.address.city} ${ORG.address.pincode}`,
    `${ORG.landline} · ${ORG.email}`,
  ]
    .filter((line) => line !== undefined)
    .join("\n");
}

/**
 * Sends the thank-you note at most once per donation. The claim is written
 * before the mail goes out, so two gateway callbacks cannot both send it.
 */
export async function sendDonorAcknowledgement(orderId: string): Promise<boolean> {
  const record = await claimAcknowledgement(orderId);
  if (!record) return false;
  return sendMail({
    to: record.email,
    subject: `Thank you for your gift to Anandam Trust — ${record.receiptNo || record.orderId}`,
    text: acknowledgementText(record),
  });
}
