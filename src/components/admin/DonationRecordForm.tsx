"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { adminFetch } from "@/lib/cms/client";
import { DONATION_STATUSES } from "@/lib/donation-status";

export default function DonationRecordForm({
  number,
  status,
  receiptNo,
  canEdit,
}: {
  number: number;
  status: string;
  receiptNo: string;
  canEdit: boolean;
}) {
  const router = useRouter();
  const [next, setNext] = useState(status);
  const [reason, setReason] = useState("");
  const [receipt, setReceipt] = useState(receiptNo);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null);

  if (!canEdit) {
    return (
      <p className="text-sm text-body">
        Only an administrator can change a payment status or record a receipt number.
      </p>
    );
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage(null);

    const body: Record<string, string> = {};
    if (next !== status) body.status = next;
    if (receipt.trim() !== receiptNo) body.receiptNo = receipt.trim();
    if (!Object.keys(body).length) {
      setMessage({ tone: "error", text: "Nothing has changed yet." });
      setBusy(false);
      return;
    }
    if (body.status) body.note = reason.trim();

    const result = await adminFetch(`/api/admin/donations/${number}`, {
      method: "PATCH",
      body: JSON.stringify(body),
    });
    setBusy(false);

    if (!result.ok) {
      setMessage({ tone: "error", text: result.error });
      return;
    }
    setMessage({ tone: "ok", text: "Saved. The record below now shows the new value." });
    setReason("");
    router.refresh();
  }

  const selectClass =
    "min-h-11 w-full rounded-xl border border-line bg-paper px-3 text-sm text-ink focus:outline focus:outline-2 focus:outline-royal";
  const inputClass = selectClass;

  return (
    <form onSubmit={save} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted">
            Payment status
          </span>
          <select value={next} onChange={(event) => setNext(event.target.value)} className={selectClass}>
            {DONATION_STATUSES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted">
            Receipt number (80G)
          </span>
          <input
            value={receipt}
            onChange={(event) => setReceipt(event.target.value)}
            maxLength={40}
            placeholder="e.g. ANM/80G/2026/118"
            className={inputClass}
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted">
          Why the status changed (kept in the record)
        </span>
        <input
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          maxLength={200}
          placeholder="e.g. Bank settled ₹5,000 on 12 Dec, CCAvenue showed failure"
          className={inputClass}
        />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={busy}
          className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-royal disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
        >
          {busy ? "Saving…" : "Save changes"}
        </button>
        {message && (
          <p className={`text-sm ${message.tone === "ok" ? "text-[#1f6b4a]" : "text-[#8a3d12]"}`} role="status">
            {message.text}
          </p>
        )}
      </div>
    </form>
  );
}
