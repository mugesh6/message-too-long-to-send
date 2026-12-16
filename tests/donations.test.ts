import { test } from "node:test";
import assert from "node:assert/strict";
import {
  allDonations,
  applyGatewayResult,
  createDonation,
  donationsToCsv,
  filterDonations,
  findDonation,
  istDate,
  setDonationStatus,
  setReceiptNumber,
  totalsFor,
  type Donation,
} from "../src/lib/donations.ts";
import {
  consumePasswordReset,
  createPasswordReset,
  createSessionToken,
  createUser,
  readSessionToken,
  readUsers,
  verifyPassword,
} from "../src/lib/cms/auth.ts";

const donor = (over: Partial<Parameters<typeof createDonation>[0]> = {}) => ({
  amount: 2500,
  cause: "Care for elders",
  scheme: "Monthly ration for one resident",
  note: "",
  name: "Vadiva T",
  email: "mayurbarca@example.com",
  phone: "8778389873",
  address: "12 Bharathi Street",
  city: "Chennai",
  state: "Tamil Nadu",
  pincode: "600053",
  pan: "ABCDE1234F",
  occasionDate: "2026-12-12",
  ...over,
});

const paid = (record: Donation) =>
  applyGatewayResult(record.orderId, {
    status: "success",
    trackingId: `T${record.number}`,
    bankRefNo: "REF1",
    paymentMode: "UPI",
    orderStatus: "Success",
    amount: record.amount,
  });

test("every donation gets its own number and order id", async () => {
  const first = await createDonation(donor());
  const second = await createDonation(donor({ name: "Meena K" }));
  assert.equal(second.number, first.number + 1);
  assert.match(first.orderId, /^AT\d+$/);
  assert.notEqual(first.orderId, second.orderId);
  assert.equal(first.status, "pending");
  assert.equal((await findDonation(first.orderId))?.name, "Vadiva T");
});

test("a repeated gateway callback does not duplicate the history, and a late failure cannot undo a payment", async () => {
  const record = await createDonation(donor());
  const afterSuccess = await paid(record);
  const historyLength = afterSuccess?.history.length ?? 0;

  const repeated = await applyGatewayResult(record.orderId, {
    status: "success",
    trackingId: `T${record.number}`,
    orderStatus: "Success",
    amount: record.amount,
  });
  assert.equal(repeated?.history.length, historyLength);
  assert.equal(repeated?.status, "success");

  const late = await applyGatewayResult(record.orderId, {
    status: "failed",
    trackingId: `T${record.number}`,
    failureMessage: "Cancelled at bank",
  });
  assert.equal(late?.status, "success", "a confirmed payment must stay confirmed");
  assert.equal(late?.gateway.trackingId, `T${record.number}`);
});

test("a payment nobody initiated is not invented by a callback", async () => {
  assert.equal(await applyGatewayResult("AT999999", { status: "success" }), null);
});

test("the desk can change a payment status and record the 80G receipt", async () => {
  const record = await createDonation(donor({ amount: 5000 }));
  const changed = await setDonationStatus(record.number, "success", "office (admin)", "Bank settled on 12 Dec");
  assert.equal(changed?.status, "success");
  assert.equal(changed?.history.at(-1)?.by, "office (admin)");
  assert.equal(changed?.history.at(-1)?.note, "Bank settled on 12 Dec");

  const receipt = await setReceiptNumber(record.number, "ANM/80G/2026/118", "office (admin)");
  assert.equal(receipt?.receiptNo, "ANM/80G/2026/118");
});

test("search, status and date filters narrow the register, and the CSV follows the filter", async () => {
  const unique = `Filter ${Date.now()}`;
  const record = await createDonation(donor({ name: unique, pan: "ZZZZZ9999Z" }));
  await paid(record);
  const failed = await createDonation(donor({ name: `${unique} failed` }));
  await applyGatewayResult(failed.orderId, { status: "failed", failureMessage: "Declined" });

  const all = await allDonations();
  assert.equal(filterDonations(all, { query: unique }).length, 2);
  assert.equal(filterDonations(all, { query: "ZZZZZ9999Z" }).length, 1);
  assert.equal(filterDonations(all, { query: unique, status: "failed" }).length, 1);
  assert.equal(filterDonations(all, { query: unique, status: "success" }).length, 1);
  assert.equal(filterDonations(all, { query: unique, from: "2999-01-01" }).length, 0);

  const csv = donationsToCsv(filterDonations(all, { query: unique, status: "success" }));
  const [header, row] = csv.split("\r\n");
  assert.match(header, /"Donation No"/);
  assert.match(row, new RegExp(`"${unique}"`));
  assert.match(row, /"ZZZZZ9999Z"/);
});

test("totals count only money that actually arrived", async () => {
  const before = totalsFor(await allDonations());
  const record = await createDonation(donor({ amount: 1500 }));
  const pending = totalsFor(await allDonations());
  assert.equal(pending.awaitingCount, before.awaitingCount + 1);
  assert.equal(pending.received, before.received);

  await paid(record);
  const after = totalsFor(await allDonations());
  assert.equal(after.received, before.received + 1500);
  assert.equal(after.today, before.today + 1500);
  assert.equal(after.todayCount, before.todayCount + 1);
  assert.equal(after.month, before.month + 1500);
  assert.equal(istDate(record.initiatedAt).length, 10);
});

test("a reset link works once, expires with its token, and changes the password", async () => {
  const user = await createUser({
    username: `office${Date.now()}`,
    name: "Office",
    password: "first-pass-123",
    role: "admin",
    email: `office${Date.now()}@example.com`,
  });

  const issued = await createPasswordReset(user.username);
  assert.ok(issued, "a user with an email should get a reset token");
  assert.ok(!issued.token.includes(user.username));

  const sessionBefore = await createSessionToken(user);
  assert.ok(await readSessionToken(sessionBefore), "the old session is valid before the change");

  const changed = await consumePasswordReset(issued.token, "second-pass-456");
  assert.equal(changed?.id, user.id);
  assert.equal(await consumePasswordReset(issued.token, "third-pass-789"), null, "the token is single use");

  const stored = (await readUsers()).find((entry) => entry.id === user.id);
  assert.ok(stored);
  assert.equal(verifyPassword(stored, "second-pass-456"), true);
  assert.equal(verifyPassword(stored, "first-pass-123"), false);

  const sessionAfter = await readSessionToken(sessionBefore);
  assert.equal(sessionAfter, null, "a password change must end existing sessions");
});

test("an account with no email gets no reset token, and an unknown name gets none either", async () => {
  const user = await createUser({
    username: `noemail${Date.now()}`,
    name: "No Email",
    password: "first-pass-123",
    role: "staff",
  });
  assert.equal(user.email, "");
  assert.equal(await createPasswordReset(user.username), null);
  assert.equal(await createPasswordReset("nobody-here"), null);
});

test("a password reset refuses a weak password", async () => {
  const user = await createUser({
    username: `weak${Date.now()}`,
    name: "Weak",
    password: "first-pass-123",
    role: "staff",
    email: `weak${Date.now()}@example.com`,
  });
  const issued = await createPasswordReset(user.username);
  assert.ok(issued);
  await assert.rejects(() => consumePasswordReset(issued.token, "short"), /at least 10 characters/);
  const still = (await readUsers()).find((entry) => entry.id === user.id);
  assert.ok(still && verifyPassword(still, "first-pass-123"), "a refused reset leaves the password alone");
});

test("a donor's result link is signed, so a typed order number proves nothing", async () => {
  const { donationResultToken, donationResultTokenMatches } = await import("../src/lib/donation-token.ts");

  const started = await createDonation({
    name: "Signature Check",
    email: "signature@example.com",
    phone: "9840000000",
    pan: "ABCDE1234F",
    address: "12 Gandhi Road",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600001",
    cause: "Hari Goshala",
    scheme: "Fodder for a week",
    note: "",
    occasionDate: "",
    amount: 1500,
  });

  const token = await donationResultToken(started.orderId);
  assert.ok(token.length >= 20);
  assert.equal(await donationResultTokenMatches(started.orderId, token), true);
  assert.equal(await donationResultTokenMatches(started.orderId, "not-a-real-token"), false);
  assert.equal(await donationResultTokenMatches(started.orderId, undefined), false);
  assert.equal(await donationResultTokenMatches("AT999999", token), false, "a token for one order never opens another");
});
