import { promises as fs } from "node:fs";
import path from "node:path";
import { DATA_DIR, writeAtomic } from "./cms/store";
import type { DonationStatus } from "./donation-status";

export type { DonationStatus } from "./donation-status";
export { DONATION_STATUSES } from "./donation-status";

// Donations are kept next to the CMS content, outside the application folder, so
// a rebuild or a new ZIP never erases the register. One JSON file holds every
// record and a running number, and every write goes through a single queue so two
// donors paying at the same moment cannot overwrite each other.

export const DONATIONS_DIR = path.join(DATA_DIR, "donations");
export const DONATIONS_FILE = path.join(DONATIONS_DIR, "records.json");

export type DonationEvent = {
  at: string;
  from: DonationStatus | null;
  to: DonationStatus;
  by: string;
  note: string;
};

export type DonationGateway = {
  trackingId: string | null;
  bankRefNo: string | null;
  paymentMode: string | null;
  orderStatus: string | null;
  statusMessage: string | null;
  failureMessage: string | null;
  cardName: string | null;
  amount: number | null;
};

export type Donation = {
  number: number;
  orderId: string;
  status: DonationStatus;
  amount: number;
  currency: "INR";
  cause: string;
  scheme: string;
  note: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  pan: string;
  occasionDate: string;
  receiptNo: string;
  acknowledgedAt: string | null;
  initiatedAt: string;
  completedAt: string | null;
  updatedAt: string;
  gateway: DonationGateway;
  history: DonationEvent[];
};

type Store = { version: 1; nextNumber: number; records: Donation[] };

const FIRST_NUMBER = 1001;

function emptyStore(): Store {
  return { version: 1, nextNumber: FIRST_NUMBER, records: [] };
}

let queue: Promise<unknown> = Promise.resolve();

/** Runs one store operation at a time, in call order. */
function serial<T>(work: () => Promise<T>): Promise<T> {
  const run = queue.then(work, work);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

async function readStore(): Promise<Store> {
  try {
    const raw = await fs.readFile(DONATIONS_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<Store>;
    if (!Array.isArray(parsed.records)) return emptyStore();
    return {
      version: 1,
      nextNumber: Number.isFinite(parsed.nextNumber) ? Number(parsed.nextNumber) : FIRST_NUMBER,
      records: parsed.records,
    };
  } catch {
    return emptyStore();
  }
}

function writeStore(store: Store) {
  return writeAtomic(DONATIONS_FILE, JSON.stringify(store, null, 2));
}

const now = () => new Date().toISOString();

export function orderIdFor(number: number) {
  return `AT${number}`;
}

export type NewDonation = {
  amount: number;
  cause: string;
  scheme: string;
  note: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  pan: string;
  occasionDate: string;
};

/** Reserves the next donation number and writes the record the gateway will report on. */
export function createDonation(input: NewDonation): Promise<Donation> {
  return serial(async () => {
    const store = await readStore();
    const number = store.nextNumber;
    const at = now();
    const record: Donation = {
      number,
      orderId: orderIdFor(number),
      status: "pending",
      amount: Math.round(input.amount),
      currency: "INR",
      cause: input.cause,
      scheme: input.scheme,
      note: input.note,
      name: input.name,
      email: input.email,
      phone: input.phone,
      address: input.address,
      city: input.city,
      state: input.state,
      pincode: input.pincode,
      pan: input.pan,
      occasionDate: input.occasionDate,
      receiptNo: "",
      acknowledgedAt: null,
      initiatedAt: at,
      completedAt: null,
      updatedAt: at,
      gateway: {
        trackingId: null,
        bankRefNo: null,
        paymentMode: null,
        orderStatus: null,
        statusMessage: null,
        failureMessage: null,
        cardName: null,
        amount: null,
      },
      history: [{ at, from: null, to: "pending", by: "website", note: "Donor sent to the payment page" }],
    };
    store.records.push(record);
    store.nextNumber = number + 1;
    await writeStore(store);
    return record;
  });
}

export function findDonation(orderId: string): Promise<Donation | null> {
  return serial(async () => {
    const store = await readStore();
    return store.records.find((record) => record.orderId === orderId) ?? null;
  });
}

export function findDonationByNumber(number: number): Promise<Donation | null> {
  return serial(async () => {
    const store = await readStore();
    return store.records.find((record) => record.number === number) ?? null;
  });
}

export type GatewayResult = {
  status: DonationStatus;
  trackingId?: string;
  bankRefNo?: string;
  paymentMode?: string;
  orderStatus?: string;
  statusMessage?: string;
  failureMessage?: string;
  cardName?: string;
  amount?: number;
  note?: string;
};

/**
 * Applies what the gateway said. A repeated callback (CCAvenue retries, a donor
 * reloading the result page) does not add a second history line, and a late
 * failure report never overwrites a confirmed payment.
 */
export function applyGatewayResult(orderId: string, result: GatewayResult): Promise<Donation | null> {
  return serial(async () => {
    const store = await readStore();
    const record = store.records.find((entry) => entry.orderId === orderId);
    if (!record) return null;

    const at = now();
    record.gateway = {
      trackingId: result.trackingId?.trim() || record.gateway.trackingId,
      bankRefNo: result.bankRefNo?.trim() || record.gateway.bankRefNo,
      paymentMode: result.paymentMode?.trim() || record.gateway.paymentMode,
      orderStatus: result.orderStatus?.trim() || record.gateway.orderStatus,
      statusMessage: result.statusMessage?.trim() || record.gateway.statusMessage,
      failureMessage: result.failureMessage?.trim() || record.gateway.failureMessage,
      cardName: result.cardName?.trim() || record.gateway.cardName,
      amount: typeof result.amount === "number" && Number.isFinite(result.amount) ? result.amount : record.gateway.amount,
    };
    record.updatedAt = at;

    const confirmed = record.status === "success" || record.status === "refunded";
    const incomingIsFailure = result.status === "failed" || result.status === "cancelled";
    const duplicate =
      record.status === result.status &&
      result.trackingId !== undefined &&
      record.gateway.trackingId === result.trackingId;

    if (!duplicate && !(confirmed && incomingIsFailure && record.status !== result.status)) {
      record.status = result.status;
      record.completedAt = result.status === "pending" ? null : at;
      record.history.push({
        at,
        from: record.history.at(-1)?.to ?? null,
        to: result.status,
        by: "payment gateway",
        note: result.note ?? result.failureMessage ?? result.statusMessage ?? "Status reported by CCAvenue",
      });
    }

    await writeStore(store);
    return record;
  });
}

/**
 * Claims the thank-you note for a donor. Returns the record only for the first
 * caller, so a repeated gateway callback cannot email the same donor twice.
 */
export function claimAcknowledgement(orderId: string): Promise<Donation | null> {
  return serial(async () => {
    const store = await readStore();
    const record = store.records.find((entry) => entry.orderId === orderId);
    if (!record || record.status !== "success" || record.acknowledgedAt) return null;
    record.acknowledgedAt = now();
    await writeStore(store);
    return record;
  });
}

/** The donations desk correcting a status by hand, as the CCAvenue panel allows. */
export function setDonationStatus(
  number: number,
  status: DonationStatus,
  actor: string,
  note: string,
): Promise<Donation | null> {
  return serial(async () => {
    const store = await readStore();
    const record = store.records.find((entry) => entry.number === number);
    if (!record) return null;
    if (record.status === status && !note) return record;

    const at = now();
    record.history.push({ at, from: record.status, to: status, by: actor, note: note || "Changed by hand" });
    record.status = status;
    if (status !== "pending" && !record.completedAt) record.completedAt = at;
    if (status === "pending") record.completedAt = null;
    record.updatedAt = at;
    await writeStore(store);
    return record;
  });
}

export function setReceiptNumber(number: number, receiptNo: string, actor: string): Promise<Donation | null> {
  return serial(async () => {
    const store = await readStore();
    const record = store.records.find((entry) => entry.number === number);
    if (!record) return null;
    record.receiptNo = receiptNo;
    record.updatedAt = now();
    record.history.push({
      at: record.updatedAt,
      from: record.status,
      to: record.status,
      by: actor,
      note: receiptNo ? `80G receipt ${receiptNo} recorded` : "80G receipt number cleared",
    });
    await writeStore(store);
    return record;
  });
}

/**
 * Money in, grouped the way the Trust reports it: by Indian calendar month
 * (Asia/Kolkata, so a gift at 1 am on the 1st lands in the right month) and by
 * the calendar year. Only confirmed payments count as received.
 */
export function reportByPeriod(records: Donation[], unit: "month" | "year"): PeriodTotals[] {
  const buckets = new Map<string, PeriodTotals>();

  for (const record of records) {
    const date = istDate(record.initiatedAt);
    const key = unit === "month" ? date.slice(0, 7) : date.slice(0, 4);
    const bucket =
      buckets.get(key) ??
      {
        key,
        label:
          unit === "month"
            ? new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric", timeZone: "Asia/Kolkata" }).format(
                new Date(`${key}-01T12:00:00+05:30`),
              )
            : key,
        received: 0,
        count: 0,
        awaiting: 0,
        failed: 0,
      };
    if (record.status === "success") {
      bucket.received += record.amount;
      bucket.count += 1;
    } else if (record.status === "pending") {
      bucket.awaiting += 1;
    } else {
      bucket.failed += 1;
    }
    buckets.set(key, bucket);
  }

  return [...buckets.values()].sort((a, b) => (a.key < b.key ? 1 : -1));
}

export function allDonations(): Promise<Donation[]> {
  return serial(async () => {
    const store = await readStore();
    return [...store.records].sort((a, b) => b.number - a.number);
  });
}

export type DonationFilter = {
  query?: string;
  status?: DonationStatus | "all";
  from?: string;
  to?: string;
};

/** Date of a moment in Indian Standard Time, as YYYY-MM-DD. */
export function istDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", dateStyle: "short" }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function matchesFilter(record: Donation, filter: DonationFilter) {
  const status = filter.status ?? "all";
  if (status !== "all" && record.status !== status) return false;

  if (filter.from && istDate(record.initiatedAt) < filter.from) return false;
  if (filter.to && istDate(record.initiatedAt) > filter.to) return false;

  const query = filter.query?.trim().toLowerCase();
  if (!query) return true;
  const haystack = [
    String(record.number),
    record.orderId,
    record.name,
    record.email,
    record.phone,
    record.pan,
    record.cause,
    record.scheme,
    record.gateway.trackingId ?? "",
    record.receiptNo,
  ]
    .join(" ")
    .toLowerCase();
  return query.split(/\s+/).every((word) => haystack.includes(word));
}

export function filterDonations(records: Donation[], filter: DonationFilter) {
  return records.filter((record) => matchesFilter(record, filter));
}

export type Totals = {
  received: number;
  receivedCount: number;
  today: number;
  todayCount: number;
  month: number;
  monthCount: number;
  awaitingCount: number;
  failedCount: number;
};

export type PeriodTotals = {
  key: string;
  label: string;
  received: number;
  count: number;
  awaiting: number;
  failed: number;
};

export function totalsFor(records: Donation[], todayIso = istDate(now())): Totals {
  const month = todayIso.slice(0, 7);
  const totals: Totals = {
    received: 0,
    receivedCount: 0,
    today: 0,
    todayCount: 0,
    month: 0,
    monthCount: 0,
    awaitingCount: 0,
    failedCount: 0,
  };
  for (const record of records) {
    if (record.status === "pending") totals.awaitingCount += 1;
    if (record.status === "failed" || record.status === "cancelled") totals.failedCount += 1;
    if (record.status !== "success") continue;

    const day = istDate(record.completedAt ?? record.initiatedAt);
    totals.received += record.amount;
    totals.receivedCount += 1;
    if (day === todayIso) {
      totals.today += record.amount;
      totals.todayCount += 1;
    }
    if (day.slice(0, 7) === month) {
      totals.month += record.amount;
      totals.monthCount += 1;
    }
  }
  return totals;
}

const CSV_COLUMNS: { key: string; value: (record: Donation) => string }[] = [
  { key: "Donation No", value: (r) => String(r.number) },
  { key: "Order ID", value: (r) => r.orderId },
  { key: "Status", value: (r) => r.status },
  { key: "Amount (INR)", value: (r) => String(r.amount) },
  { key: "Name", value: (r) => r.name },
  { key: "Email", value: (r) => r.email },
  { key: "Phone", value: (r) => r.phone },
  { key: "PAN", value: (r) => r.pan },
  { key: "Address", value: (r) => [r.address, r.city, r.state, r.pincode].filter(Boolean).join(", ") },
  { key: "Donation purpose", value: (r) => r.cause },
  { key: "What it funds", value: (r) => r.scheme },
  { key: "Event/occasion date", value: (r) => r.occasionDate },
  { key: "Donation made on", value: (r) => r.initiatedAt },
  { key: "Transaction ID", value: (r) => r.gateway.trackingId ?? "" },
  { key: "Bank reference", value: (r) => r.gateway.bankRefNo ?? "" },
  { key: "Payment mode", value: (r) => r.gateway.paymentMode ?? "" },
  { key: "Receipt name", value: (r) => r.receiptNo },
];

const csvCell = (value: string) => `"${value.replace(/"/g, '""')}"`;

export function donationsToCsv(records: Donation[]) {
  const header = CSV_COLUMNS.map((column) => csvCell(column.key)).join(",");
  const rows = records.map((record) => CSV_COLUMNS.map((column) => csvCell(column.value(record))).join(","));
  return [header, ...rows].join("\r\n");
}

export function maskPan(pan: string) {
  if (pan.length < 4) return pan ? "••••" : "";
  return `${pan.slice(0, 2)}••••${pan.slice(-2)}`;
}

/** Amounts travel through the gateway as rupees with two decimals; compare in paise. */
export const paise = (value: number) => Math.round(value * 100);

export type GatewayVerification =
  | { ok: true }
  | { ok: false; code: "order" | "amount" | "currency" | "status"; reason: string };

const reportedMoney = (value: string | undefined) => {
  if (value === undefined || value.trim() === "") return undefined;
  const amount = Number(value);
  return Number.isFinite(amount) ? Math.round(amount * 100) : undefined;
};

/**
 * Checks the decrypted CCAvenue callback against the donation we recorded before
 * sending the donor to the bank. A callback is only accepted as a payment when the
 * order, the amount and the currency all match: anything else is left for the
 * office to reconcile with the bank instead of showing a false receipt.
 */
export function verifyGatewaySuccess(
  record: Pick<Donation, "orderId" | "amount" | "currency" | "number">,
  reported: { order_id?: string; amount?: string; currency?: string; order_status?: string },
): GatewayVerification {
  const status = (reported.order_status ?? "").trim().toLowerCase();
  if (status !== "success") {
    return { ok: false, code: "status", reason: `The gateway did not report success (it reported “${reported.order_status ?? "nothing"}”).` };
  }

  const orderId = (reported.order_id ?? "").trim();
  if (orderId !== record.orderId) {
    return {
      ok: false,
      code: "order",
      reason: `The gateway confirmed order “${orderId || "none"}”, but this payment is ${record.orderId}.`,
    };
  }

  const currency = (reported.currency ?? "").trim().toUpperCase();
  if (currency && currency !== record.currency) {
    return {
      ok: false,
      code: "currency",
      reason: `The gateway charged in ${currency}, but this donation is in ${record.currency}.`,
    };
  }

  const amount = reportedMoney(reported.amount);
  if (amount === undefined || amount !== paise(record.amount)) {
    return {
      ok: false,
      code: "amount",
      reason:
        amount === undefined
          ? "The gateway's confirmation did not include an amount, so it could not be matched to this donation."
          : `The gateway confirmed ₹${(amount / 100).toFixed(2)}, but this donation is ₹${record.amount.toFixed(2)}.`,
    };
  }

  return { ok: true };
}

/** The register as it stands, for the CMS backup file. */
export function donationBackup(): Promise<Store> {
  return serial(async () => readStore());
}

/**
 * Puts donations from a backup file back. Records already on the server win, so a
 * restore can never overwrite a newer payment state; missing ones are added and the
 * running number only ever moves forward.
 */
export function restoreDonations(raw: unknown): Promise<number> {
  return serial(async () => {
    if (!raw || typeof raw !== "object") return 0;
    const incoming = raw as Partial<Store>;
    if (!Array.isArray(incoming.records)) return 0;

    const store = await readStore();
    const known = new Set(store.records.map((record) => record.orderId));
    let added = 0;
    for (const record of incoming.records as Donation[]) {
      if (!record || typeof record.orderId !== "string" || known.has(record.orderId)) continue;
      if (!Number.isFinite(record.number) || !Number.isFinite(record.amount)) continue;
      store.records.push(record);
      known.add(record.orderId);
      added += 1;
    }

    const highest = store.records.reduce((max, record) => Math.max(max, record.number), FIRST_NUMBER - 1);
    const claimed = Number(incoming.nextNumber);
    const next = Math.max(highest + 1, Number.isFinite(claimed) ? claimed : FIRST_NUMBER);
    if (next > store.nextNumber) store.nextNumber = next;
    if (added) await writeStore(store);
    return added;
  });
}
