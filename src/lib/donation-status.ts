export type DonationStatus = "pending" | "success" | "failed" | "cancelled" | "refunded";

export const DONATION_STATUSES: { value: DonationStatus; label: string }[] = [
  { value: "pending", label: "Awaiting payment" },
  { value: "success", label: "Paid" },
  { value: "failed", label: "Failed" },
  { value: "cancelled", label: "Cancelled by donor" },
  { value: "refunded", label: "Refunded" },
];

export const donationStatusLabel = (value: string) =>
  DONATION_STATUSES.find((entry) => entry.value === value)?.label ?? value;
