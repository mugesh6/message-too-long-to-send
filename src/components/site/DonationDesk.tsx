"use client";

import { useMemo, useRef, useState } from "react";
import Icon from "./Icon";
import { ORG } from "@/content/site";
import { donationCauses, inr, MAX_DONATION, MIN_DONATION, type DonationCause } from "@/content/donation";

type Status = "idle" | "sending" | "error";

const inputBase =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-[0.95rem] text-ink placeholder:text-muted/70 transition-colors focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PAN = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

type Form = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  pan: string;
  occasionDate: string;
  note: string;
  consent: boolean;
};

const EMPTY: Form = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "Chennai",
  state: "Tamil Nadu",
  pincode: "",
  pan: "",
  occasionDate: "",
  note: "",
  consent: false,
};

export default function DonationDesk({
  gateway,
  causes,
}: {
  gateway: { ready: boolean; mode: "sandbox" | "live"; demo: boolean };
  causes: DonationCause[];
}) {
  const demo = gateway.demo;
  const list = causes.length ? causes : donationCauses;
  const lookup = (slug: string) => list.find((c) => c.slug === slug);
  const [causeSlug, setCauseSlug] = useState(list[0].slug);
  const cause = lookup(causeSlug) ?? list[0];
  const [schemeId, setSchemeId] = useState(cause.schemes[0].id);
  const [custom, setCustom] = useState("");
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const scheme = cause.schemes.find((s) => s.id === schemeId) ?? cause.schemes[0];
  const amount = scheme.amount ?? (custom ? Number(custom) : 0);
  const needsCustom = scheme.amount === null;

  const amountLabel = useMemo(() => (amount > 0 ? inr(amount) : "₹—"), [amount]);
  const set = (k: keyof Form) => (v: string | boolean) => setForm((f) => ({ ...f, [k]: v }));

  function chooseCause(slug: string) {
    const next = lookup(slug);
    if (!next) return;
    setCauseSlug(slug);
    setSchemeId(next.schemes[0].id);
    setCustom("");
    setErrors({});
    setStatus("idle");
  }

  function validate() {
    const next: Record<string, string> = {};
    if (!Number.isFinite(amount) || amount < MIN_DONATION) {
      next.amount = `Enter an amount of at least ₹${MIN_DONATION}.`;
    } else if (amount > MAX_DONATION) {
      next.amount = `For a gift above ${inr(MAX_DONATION)}, please call the office so we can receipt it properly.`;
    }
    if (form.name.trim().length < 2) next.name = "Please give the name the receipt should carry.";
    if (!EMAIL.test(form.email.trim())) next.email = "We send the 80G receipt here — please check the address.";
    const phone = form.phone.replace(/[\s-]/g, "").replace(/^\+?91/, "");
    if (!/^[0-9]{10}$/.test(phone)) next.phone = "A 10-digit Indian mobile number, please.";
    if (form.pincode && !/^[0-9]{6}$/.test(form.pincode.trim())) next.pincode = "PIN code is 6 digits.";
    if (!PAN.test(form.pan.trim().toUpperCase())) {
      next.pan = form.pan.trim() ? "That PAN does not look right (e.g. ABCDE1234F)." : "PAN is required for the 80G receipt.";
    }
    if (!form.consent) next.consent = "Please accept the terms to continue.";
    return next;
  }

  function focusFirst(next: Record<string, string>) {
    const key = ["amount", "name", "email", "phone", "pincode", "pan", "consent"].find((k) => next[k]);
    if (!key) return;
    const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${key}"]`);
    el?.focus();
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (demo) {
      setStatus("idle");
      return;
    }
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("idle");
      focusFirst(next);
      return;
    }
    setStatus("sending");
    setMessage("");

    try {
      const res = await fetch("/api/payments/ccavenue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cause: cause.slug,
          scheme: scheme.id,
          amount,
          name: form.name,
          email: form.email,
          phone: form.phone,
          address: form.address,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
          pan: form.pan.trim().toUpperCase(),
          occasionDate: form.occasionDate,
          note: form.note,
          consent: true,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.action) {
        setStatus("error");
        setMessage(data.message ?? "The payment page could not be opened. Please try again.");
        return;
      }
      // Hand the browser to CCAvenue with a real form POST, exactly as their kit expects.
      const el = document.createElement("form");
      el.method = "POST";
      el.action = data.action;
      for (const [k, v] of Object.entries(data.fields as Record<string, string>)) {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = k;
        input.value = String(v);
        el.appendChild(input);
      }
      document.body.appendChild(el);
      el.submit();
    } catch {
      setStatus("error");
      setMessage("The connection dropped before the payment page opened. Please try again.");
    }
  }

  const tint = cause.theme.tint;
  const accent = cause.theme.accent;
  const deep = cause.theme.deep;
  const busy = status === "sending";

  return (
    <div id="give" className="grid min-w-0 gap-6 lg:grid-cols-[1.12fr_0.88fr] lg:items-start lg:gap-10">
      <div className="min-w-0">
        {demo && (
          <div
            id="donation-demo-note"
            role="note"
            className="mb-5 flex gap-3 rounded-[14px] border border-line bg-surface px-4 py-3.5 text-sm leading-relaxed text-ink shadow-soft"
          >
            <span className="mt-0.5 h-9 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
            <p>
              <strong className="font-semibold">Demonstration site — online payment is switched off.</strong> The give desk
              works exactly as it does live, but no CCAvenue page opens and nothing can be charged here.
            </p>
          </div>
        )}
        <div role="group" aria-label="Choose a cause" className="flex max-w-full snap-x gap-2 overflow-x-auto pb-2 [scrollbar-width:thin] sm:flex-wrap sm:overflow-visible">
          {list.map((c) => {
            const active = c.slug === causeSlug;
            return (
              <button
                key={c.slug}
                type="button"
                aria-pressed={active}
                onClick={() => chooseCause(c.slug)}
                className="flex min-h-[44px] shrink-0 snap-start items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors"
                style={{
                  background: active ? c.theme.deep : "#ffffff",
                  borderColor: active ? c.theme.deep : "#e8e2d3",
                  color: active ? "#ffffff" : "#142b49",
                }}
              >
                <Icon name={c.icon} size={16} className={active ? "text-gold" : ""} />
                {c.deskName}
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-[16px] border border-line bg-surface p-5 shadow-soft sm:p-6">
          <div className="flex items-start gap-3">
            <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full" style={{ background: tint, color: accent }}>
              <Icon name={cause.icon} size={18} />
            </span>
            <div>
              <h2 className="display text-[1.45rem] leading-tight">{cause.deskName}</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">{cause.blurb}</p>
            </div>
          </div>

          <fieldset className="mt-5">
            <legend className="text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-muted">What your gift funds</legend>
            <div className="mt-3 grid gap-2.5">
              {cause.schemes.map((s) => {
                const active = s.id === scheme.id;
                return (
                  <label
                    key={s.id}
                    className="group relative flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors"
                    style={{
                      borderColor: active ? accent : "#e8e2d3",
                      background: active ? tint : "#ffffff",
                    }}
                  >
                    <input
                      type="radio"
                      name="donation-scheme"
                      value={s.id}
                      checked={active}
                      onChange={() => {
                        setSchemeId(s.id);
                        setErrors((e) => ({ ...e, amount: "" }));
                        setStatus("idle");
                      }}
                      className="mt-1 h-4 w-4 shrink-0"
                      style={{ accentColor: accent }}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <span className="text-[0.98rem] font-semibold text-ink">{s.title}</span>
                        <span className="tnum shrink-0 font-serif text-[1.05rem] font-semibold" style={{ color: deep }}>
                          {s.amount === null ? "Your amount" : inr(s.amount)}
                        </span>
                      </span>
                      <span className="mt-1 block text-[0.85rem] leading-relaxed text-muted">{s.detail}</span>
                      {s.repeatable && (
                        <span className="mt-1.5 inline-block rounded-full bg-white/70 px-2 py-0.5 text-[0.75rem] font-semibold uppercase tracking-[0.12em]" style={{ color: deep }}>
                          Repeat monthly
                        </span>
                      )}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {needsCustom && (
            <div className="mt-4">
              <label htmlFor="donation-amount" className="mb-1.5 block text-[0.8rem] font-semibold text-ink">
                Your amount <span className="text-orange-deep">*</span>
              </label>
              <div className="relative max-w-[16rem]">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-serif text-lg text-muted">₹</span>
                <input
                  id="donation-amount"
                  data-field="amount"
                  type="number"
                  inputMode="numeric"
                  min={MIN_DONATION}
                  step={100}
                  value={custom}
                  onChange={(e) => setCustom(e.target.value.replace(/[^0-9]/g, ""))}
                  placeholder="2500"
                  aria-invalid={!!errors.amount}
                  aria-describedby={errors.amount ? "donation-amount-error" : undefined}
                  className={`${inputBase} tnum pl-9 font-serif text-lg`}
                />
              </div>
              {errors.amount && (
                <p id="donation-amount-error" className="mt-1.5 text-xs font-medium text-orange-deep">
                  {errors.amount}
                </p>
              )}
            </div>
          )}
        </div>

        <form id="donation-form" ref={formRef} onSubmit={submit} noValidate aria-describedby={demo ? "donation-demo-note" : undefined} className="mt-6 rounded-[16px] border border-line bg-surface p-5 shadow-soft sm:p-6">
          <h2 className="display text-[1.35rem]">Your details</h2>
          <p className="mt-1 text-sm text-muted">The receipt is issued in this name. Nothing else is stored on this website.</p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Name on the receipt" name="name" value={form.name} onChange={set("name")} error={errors.name} required autoComplete="name" />
            <Field label="Email" name="email" type="email" value={form.email} onChange={set("email")} error={errors.email} required autoComplete="email" placeholder="you@example.com" />
            <Field label="Mobile" name="phone" type="tel" value={form.phone} onChange={set("phone")} error={errors.phone} required autoComplete="tel" placeholder="10-digit mobile" />
            <Field label="PAN (for the 80G receipt)" name="pan" value={form.pan} onChange={set("pan")} error={errors.pan} required placeholder="ABCDE1234F" hint="Required — the 80G receipt is issued against it. 10 characters, e.g. ABCDE1234F." />
            <div className="sm:col-span-2">
              <Field label="Address" name="address" value={form.address} onChange={set("address")} autoComplete="street-address" hint="Optional — used by the payment page." />
            </div>
            <Field label="City" name="city" value={form.city} onChange={set("city")} autoComplete="address-level2" />
            <Field label="State" name="state" value={form.state} onChange={set("state")} autoComplete="address-level1" />
            <Field label="PIN code" name="pincode" value={form.pincode} onChange={set("pincode")} error={errors.pincode} autoComplete="postal-code" placeholder="600053" />
            <Field label="Occasion date" name="occasionDate" type="date" value={form.occasionDate} onChange={set("occasionDate")} hint="Optional — a birthday, anniversary or remembrance this gift marks." />
            <Field label="Dedicate or note this gift" name="note" value={form.note} onChange={set("note")} placeholder="e.g. in memory of my father" />
          </div>

          <label className="mt-5 flex items-start gap-3 rounded-xl border border-line bg-paper px-4 py-3 text-sm text-body">
            <input
              type="checkbox"
              data-field="consent"
              checked={form.consent}
              onChange={(e) => set("consent")(e.target.checked)}
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? "donation-consent-error" : undefined}
              className="mt-0.5 h-4 w-4 accent-[#254a91]"
            />
            <span>
              I confirm this gift is my own money and I accept the donation terms. Duplicate or failed transactions are
              refunded to the same account within 7 working days.
              {errors.consent && (
                <span id="donation-consent-error" className="mt-1 block text-xs font-medium text-orange-deep">
                  {errors.consent}
                </span>
              )}
            </span>
          </label>

          {status === "error" && (
            <div role="alert" className="mt-4 rounded-xl border border-orange-deep/30 bg-peach px-4 py-3.5 text-sm text-[#7a3210]">
              <strong className="font-semibold">The secure payment page did not open.</strong>
              <p className="mt-1">{message}</p>
              <p className="mt-1.5">
                You can still finish this gift by calling {ORG.contacts.donations[0].phone} or {ORG.contacts.donations[1].phone}, or by
                writing to {ORG.email}.
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={busy || demo}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 font-semibold text-white transition-colors hover:bg-royal disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:bg-ink lg:hidden"
          >
            {demo ? "Payments off on this demo" : busy ? "Opening CCAvenue…" : `Donate now ${amountLabel}`}
            <Icon name="arrow" size={17} />
          </button>

          <p className="mt-4 flex gap-2 text-xs leading-relaxed text-muted">
            <Icon name="shield" size={15} className="mt-0.5 shrink-0 text-royal" />
            <span>
              Indian donations only — the Trust does not hold FCRA registration for foreign gifts. Card, UPI and netbanking are
              handled entirely on the bank&apos;s page; Anandam never sees your card details.
            </span>
          </p>
        </form>
      </div>

      <aside className="min-w-0 lg:sticky lg:top-[calc(var(--header-h)+1rem)]">
        <div className="overflow-hidden rounded-[16px] bg-ink text-white shadow-lift">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">Your gift</p>
            <span className="rounded-full border border-white/25 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#dbe3ef]">
              {demo ? "Demo · payments off" : gateway.ready ? (gateway.mode === "live" ? "Secure · CCAvenue" : "Test mode") : "CCAvenue"}
            </span>
          </div>

          <div className="px-5 py-5">
            <p className="flex items-center gap-2 text-[0.82rem] font-semibold text-[#dbe3ef]">
              <span className="h-2 w-2 rounded-full" style={{ background: accent }} aria-hidden="true" />
              {cause.deskName}
            </p>
            <p className="mt-2 min-h-[2.6em] text-[0.95rem] leading-snug text-white">{scheme.title}</p>

            <p aria-live="polite" className="mt-4 flex items-baseline gap-1.5">
              <span className="serif text-[clamp(2.4rem,1.6rem+3vw,3.4rem)] font-semibold leading-none tracking-tight text-gold tnum">
                {amountLabel}
              </span>
              <span className="text-[0.82rem] font-medium text-[#d5deeb]">{scheme.repeatable ? "one month" : "one-time"}</span>
            </p>

            <p className="mt-3 text-[0.85rem] leading-relaxed text-[#d5deeb]">
              {scheme.amount === null ? scheme.detail : "Funds are spent on this programme and receipted in your name."}
            </p>

            <button
              type="submit"
              form="donation-form"
              disabled={busy || demo}
              className="mt-5 hidden w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 font-semibold text-ink transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 motion-reduce:hover:translate-y-0 lg:inline-flex"
            >
              {demo ? "Payments off on this demo" : busy ? "Opening CCAvenue…" : `Donate now ${amountLabel}`}
              <Icon name="arrow" size={17} />
            </button>

            <ul className="mt-5 grid gap-2 border-t border-white/10 pt-4 text-[0.82rem] text-[#d5deeb]">
              <li className="flex items-center gap-2">
                <Icon name="check" size={14} className="text-gold" /> 80G receipt emailed to you
              </li>
              <li className="flex items-center gap-2">
                <Icon name="check" size={14} className="text-gold" /> Card, UPI (GPay, PhonePe) and netbanking
              </li>
              <li className="flex items-center gap-2">
                <Icon name="check" size={14} className="text-gold" /> No charges added to your gift
              </li>
            </ul>
          </div>

          <div className="border-t border-white/10 bg-white/[0.04] px-5 py-4 text-[0.82rem] leading-relaxed text-[#d5deeb]">
            Prefer to give monthly, by UPI or by cheque? Call{" "}
            <a className="font-semibold text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold" href={`tel:+91${ORG.contacts.donations[0].phone}`}>
              {ORG.contacts.donations[0].phone}
            </a>{" "}
            and the office will set it up.
          </div>
        </div>

        <p className="mt-3 px-1 text-[0.72rem] leading-relaxed text-muted">
          Payments are processed by CCAvenue on the Trust&apos;s merchant account. If money leaves your account without a receipt,
          call the office within 7 days and it is refunded.
        </p>
      </aside>
    </div>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  hint,
  type = "text",
  required,
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  hint?: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  const id = `donation-${name}`;
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[0.8rem] font-semibold text-ink">
        {label} {required && <span className="text-orange-deep">*</span>}
      </label>
      <input
        id={id}
        data-field={name}
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        className={`${inputBase} ${error ? "border-orange-deep" : ""}`}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-orange-deep">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
