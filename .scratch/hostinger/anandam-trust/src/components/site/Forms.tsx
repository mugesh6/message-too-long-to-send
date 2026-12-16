"use client";

import { useState } from "react";
import Icon from "./Icon";
import { ORG } from "@/content/site";

type Result = { state: "idle" | "sending" | "sent" | "unconfigured" | "error"; message?: string };

async function post(body: Record<string, unknown>): Promise<Result> {
  try {
    const res = await fetch("/api/forms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    // The API reports its own delivery state; a 503 with configured:false means the office
    // has not connected a mailbox yet, which is different from a failed submission.
    if (data.configured === false) return { state: "unconfigured", message: data.message };
    if (!res.ok) return { state: "error", message: data.message };
    return { state: "sent", message: data.message };
  } catch {
    return { state: "error", message: "The connection dropped. Please call the office instead." };
  }
}

const inputBase =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-[0.95rem] text-ink placeholder:text-muted/70 transition-colors focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20";

function Field({
  label,
  name,
  type = "text",
  required,
  error,
  placeholder,
  value,
  onChange,
  as = "input",
  options,
  hint,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  as?: "input" | "textarea" | "select";
  options?: string[];
  hint?: string;
}) {
  const id = `f-${name}`;
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[0.8rem] font-semibold text-ink">
        {label} {required && <span className="text-orange-deep">*</span>}
      </label>
      {as === "textarea" ? (
        <textarea
          id={id}
          name={name}
          required={required}
          rows={4}
          placeholder={placeholder}
          value={value}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          onChange={(e) => onChange(e.target.value)}
          className={inputBase}
        />
      ) : as === "select" ? (
        <select
          id={id}
          name={name}
          required={required}
          value={value}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          onChange={(e) => onChange(e.target.value)}
          className={inputBase}
        >
          <option value="">Please choose…</option>
          {options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          value={value}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          onChange={(e) => onChange(e.target.value)}
          className={inputBase}
        />
      )}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs font-medium text-orange-deep">
          {error}
        </p>
      )}
    </div>
  );
}

function Fallback({ result }: { result: Result }) {
  if (result.state === "unconfigured") {
    return (
      <div role="alert" className="rounded-2xl border border-gold/60 bg-[#fff7e3] p-5 text-sm leading-relaxed text-[#5a4308]">
        <strong className="flex items-center gap-2 text-ink">
          <Icon name="shield" size={17} /> Not connected yet — nothing was sent.
        </strong>
        <p className="mt-2">
          This form is built and validated, but the Trust has not connected a mailbox to it. Please call{" "}
          <a className="font-semibold underline" href={`tel:+91${ORG.landline.replace(/-/g, "")}`}>
            {ORG.landline}
          </a>{" "}
          or WhatsApp{" "}
          <a className="font-semibold underline" href={`https://wa.me/${ORG.whatsapp}`}>
            94449 53268
          </a>
          . Your details are still in the form above.
        </p>
      </div>
    );
  }
  if (result.state === "error") {
    return (
      <div role="alert" className="rounded-2xl border border-orange/50 bg-peach p-5 text-sm text-[#6d2a0d]">
        <strong className="block text-ink">That did not go through.</strong>
        {result.message ?? "Please try again, or call the office."}
      </div>
    );
  }
  if (result.state === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-[#9ed3ae] bg-mint p-5 text-sm text-[#123f2c]">
        <strong className="block text-ink">Thank you — your note has reached the office.</strong>
        {result.message ?? "Someone will reply within two working days."}
      </div>
    );
  }
  return null;
}

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [result, setResult] = useState<Result>({ state: "idle" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!emailOk(email)) {
      setErr("Enter an email address we can actually reply to.");
      return;
    }
    setErr("");
    setResult({ state: "sending" });
    setResult(await post({ type: "newsletter", email }));
  }

  if (result.state === "sent") return <Fallback result={result} />;

  return (
    <div>
      <form onSubmit={submit} noValidate className={compact ? "flex flex-col gap-2 sm:flex-row" : "flex flex-col gap-2 sm:flex-row"}>
        <label htmlFor={compact ? "nl-footer" : "nl-page"} className="sr-only">
          Email address
        </label>
        <input
          id={compact ? "nl-footer" : "nl-page"}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          aria-invalid={!!err}
          aria-describedby={err ? "nl-err" : undefined}
          className={`${inputBase} ${compact ? "border-white/20 bg-white/10 text-white placeholder:text-white/50" : ""}`}
        />
        <button
          type="submit"
          disabled={result.state === "sending"}
          className={`shrink-0 rounded-xl px-5 py-3 text-sm font-semibold transition-colors disabled:opacity-60 ${
            compact ? "bg-gold text-ink hover:bg-[#ffc74f]" : "bg-ink text-white hover:bg-royal"
          }`}
        >
          {result.state === "sending" ? "Sending…" : "Subscribe"}
        </button>
      </form>
      {err && (
        <p id="nl-err" className={`mt-2 text-xs font-medium ${compact ? "text-gold" : "text-orange-deep"}`}>
          {err}
        </p>
      )}
      {(result.state === "unconfigured" || result.state === "error") && (
        <div className="mt-3">
          <Fallback result={result} />
        </div>
      )}
      <p className={`mt-2 text-xs ${compact ? "text-white/45" : "text-muted"}`}>
        One update a month. No sharing, unsubscribe any time.
      </p>
    </div>
  );
}

export function EnquiryForm({ reason = "General enquiry" }: { reason?: string }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    topic: reason,
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result>({ state: "idle" });

  const set = (k: string) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Please tell us your name.";
    if (!emailOk(form.email)) next.email = "A valid email lets us reply.";
    if (form.phone && form.phone.replace(/\D/g, "").length < 10) next.phone = "Use a 10-digit Indian mobile number.";
    if (form.message.trim().length < 10) next.message = "A sentence or two helps us route this correctly.";
    if (!form.consent) next.consent = "Please tick the consent box so we may reply.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setResult({ state: "sending" });
    setResult(await post({ type: "enquiry", ...form }));
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      {(result.state === "unconfigured" || result.state === "error" || result.state === "sent") && (
        <Fallback result={result} />
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" name="name" required value={form.name} onChange={set("name")} error={errors.name} placeholder="Full name" />
        <Field label="Email" name="email" type="email" required value={form.email} onChange={set("email")} error={errors.email} placeholder="you@example.com" />
        <Field label="Phone" name="phone" type="tel" value={form.phone} onChange={set("phone")} error={errors.phone} placeholder="10-digit mobile" hint="Optional, but faster for admissions and donations." />
        <Field
          label="What is this about?"
          name="topic"
          as="select"
          value={form.topic}
          onChange={set("topic")}
          options={["General enquiry", "Admission to the Home", "Education or tuition", "Medical care", "Special School", "Women's training", "Goshala visit", "Donating", "Volunteering", "Corporate partnership", "Media"]}
        />
      </div>
      <Field
        label="Message"
        name="message"
        as="textarea"
        required
        value={form.message}
        onChange={set("message")}
        error={errors.message}
        placeholder="Tell us what you need, and the best time to call."
      />
      <label className="flex items-start gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-body">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked }))}
          aria-invalid={!!errors.consent}
          className="mt-0.5 h-4 w-4 accent-[#254a91]"
        />
        <span>
          I agree that Anandam Trust may contact me about this enquiry. We never share your details with anyone else.
          {errors.consent && <span className="mt-1 block text-xs font-medium text-orange-deep">{errors.consent}</span>}
        </span>
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={result.state === "sending"}
          className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-royal disabled:opacity-60"
        >
          {result.state === "sending" ? "Sending…" : "Send message"} <Icon name="arrow" size={16} />
        </button>
        <a href={`tel:+91${ORG.landline.replace(/-/g, "")}`} className="text-sm font-semibold text-royal hover:text-ink">
          Or call {ORG.landline}
        </a>
      </div>
    </form>
  );
}

// Each pledge tier carries the gift it buys, so the caption always matches its amount.
const PLEDGE_TIERS = [
  { amount: 500, gift: "One kit" },
  { amount: 1500, gift: "One month" },
  { amount: 5000, gift: "One resident" },
  { amount: 15000, gift: "One machine" },
] as const;

export function PledgeForm({ initialAmount = 1500 }: { initialAmount?: number }) {
  const amounts = PLEDGE_TIERS.map((tier) => tier.amount);
  const giftFor = (value: number) => PLEDGE_TIERS.find((tier) => tier.amount === value)?.gift ?? "Where it is needed most";
  const [amount, setAmount] = useState(initialAmount);
  const [custom, setCustom] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", purpose: "Where it is needed most", monthly: false, note: "", consent: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result>({ state: "idle" });

  const set = (k: string) => (v: string) => setForm((f) => ({ ...f, [k]: v }));
  const chosen = custom ? Number(custom.replace(/\D/g, "")) : amount;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!chosen || chosen < 100) next.amount = "Minimum pledge is ₹100.";
    if (form.name.trim().length < 2) next.name = "Please tell us your name for the receipt.";
    if (!emailOk(form.email)) next.email = "A valid email is needed for the receipt.";
    if (form.phone && form.phone.replace(/\D/g, "").length < 10) next.phone = "Use a 10-digit number.";
    if (!form.consent) next.consent = "Please tick the consent box so we may call you.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setResult({ state: "sending" });
    setResult(await post({ type: "pledge", amount: chosen, ...form }));
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-6">
      <fieldset>
        <legend className="mb-3 text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-muted">Choose an amount</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {amounts.map((a) => {
            const selected = !custom && amount === a;
            return (
              <button
                key={a}
                type="button"
                onClick={() => {
                  setAmount(a);
                  setCustom("");
                }}
                aria-pressed={selected}
                className={`rounded-xl border px-3 py-3.5 text-center transition-colors ${
                  selected ? "border-ink bg-ink text-white" : "border-line bg-surface text-ink hover:border-royal/50"
                }`}
              >
                <span className="tnum block text-lg font-semibold">₹{a.toLocaleString("en-IN")}</span>
                <span className={`mt-0.5 block text-[0.66rem] uppercase tracking-wider ${selected ? "text-gold" : "text-muted"}`}>
                  {giftFor(a)}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-3">
          <Field
            label="Or enter your own amount (₹)"
            name="custom-amount"
            type="text"
            value={custom}
            onChange={(v) => setCustom(v.replace(/[^\d]/g, ""))}
            placeholder="e.g. 2500"
            error={errors.amount}
            hint="Minimum ₹100. Receipts are issued for every amount."
          />
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name for the receipt" name="p-name" required value={form.name} onChange={set("name")} error={errors.name} />
        <Field label="Email" name="p-email" type="email" required value={form.email} onChange={set("email")} error={errors.email} placeholder="you@example.com" />
        <Field label="Phone" name="p-phone" type="tel" value={form.phone} onChange={set("phone")} error={errors.phone} placeholder="10-digit mobile" />
        <Field
          label="Direct my gift to"
          name="p-purpose"
          as="select"
          value={form.purpose}
          onChange={set("purpose")}
          options={["Where it is needed most", "Senior citizens' Home", "Education and tuition", "Medical care", "Special School", "Women's training", "Hari Goshala", "Comfort care", "Palliative Care Centre fund"]}
        />
      </div>

      <label className="flex items-center gap-3 text-sm text-body">
        <input
          type="checkbox"
          checked={form.monthly}
          onChange={(e) => setForm((f) => ({ ...f, monthly: e.target.checked }))}
          className="h-4 w-4 accent-[#254a91]"
        />
        Make this a monthly gift — the most useful kind of support.
      </label>

      <label className="flex items-start gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-body">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked }))}
          aria-invalid={!!errors.consent}
          className="mt-0.5 h-4 w-4 accent-[#254a91]"
        />
        <span>
          I agree that Anandam Trust may call or write to me about this pledge. We never share your details with anyone else.
          {errors.consent && <span className="mt-1 block text-xs font-medium text-orange-deep">{errors.consent}</span>}
        </span>
      </label>

      {(result.state === "unconfigured" || result.state === "error" || result.state === "sent") && <Fallback result={result} />}

      <div className="rounded-2xl border border-line bg-paper p-4 text-xs leading-relaxed text-muted">
        <strong className="text-ink">No payment is taken on this page.</strong> Online payment is being configured with the
        Trust&apos;s bank. Submitting a pledge records your intent; the office then calls you to complete the transfer and
        issue the 80G receipt.
      </div>

      <button
        type="submit"
        disabled={result.state === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 font-semibold text-ink transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto"
      >
        {result.state === "sending" ? "Sending…" : `Pledge ₹${(chosen || 0).toLocaleString("en-IN")}${form.monthly ? " / month" : ""}`}
        <Icon name="arrow" size={17} />
      </button>
    </form>
  );
}

export function VolunteerForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", role: "", availability: "", message: "", consent: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result>({ state: "idle" });
  const set = (k: string) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Please tell us your name.";
    if (!emailOk(form.email)) next.email = "We need an email to send the schedule.";
    if (form.phone.replace(/\D/g, "").length < 10) next.phone = "A 10-digit mobile helps us confirm quickly.";
    if (!form.role) next.role = "Choose the role that fits you best.";
    if (!form.consent) next.consent = "Please confirm the safeguarding acknowledgement.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setResult({ state: "sending" });
    setResult(await post({ type: "volunteer", ...form }));
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      {(result.state === "unconfigured" || result.state === "error" || result.state === "sent") && <Fallback result={result} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" name="v-name" required value={form.name} onChange={set("name")} error={errors.name} />
        <Field label="Email" name="v-email" type="email" required value={form.email} onChange={set("email")} error={errors.email} />
        <Field label="Phone" name="v-phone" type="tel" required value={form.phone} onChange={set("phone")} error={errors.phone} placeholder="10-digit mobile" />
        <Field
          label="Role you are interested in"
          name="v-role"
          as="select"
          required
          value={form.role}
          onChange={set("role")}
          error={errors.role}
          options={["Tuition teacher", "Weekend companion", "Medical volunteer", "Skills trainer", "Goshala helper", "Professional skills (remote)", "Not sure — tell me what is needed"]}
        />
      </div>
      <Field label="When are you usually free?" name="v-avail" value={form.availability} onChange={set("availability")} placeholder="e.g. Sunday mornings, or weekday evenings" />
      <Field label="Anything we should know?" name="v-msg" as="textarea" value={form.message} onChange={set("message")} placeholder="Languages, qualifications, experience with children or elders…" />
      <label className="flex items-start gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-body">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked }))}
          className="mt-0.5 h-4 w-4 accent-[#254a91]"
        />
        <span>
          I understand that work with residents and children requires identity verification and a safeguarding briefing.
          {errors.consent && <span className="mt-1 block text-xs font-medium text-orange-deep">{errors.consent}</span>}
        </span>
      </label>
      <button
        type="submit"
        disabled={result.state === "sending"}
        className="inline-flex w-fit items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white hover:bg-royal disabled:opacity-60"
      >
        {result.state === "sending" ? "Sending…" : "Offer my time"} <Icon name="arrow" size={16} />
      </button>
    </form>
  );
}
