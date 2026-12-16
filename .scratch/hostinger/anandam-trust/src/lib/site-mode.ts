// SITE_MODE=demo marks a review copy: the give desk is shown but nothing can be charged,
// and the whole site is kept out of search engines. Anything else (or unset) is the real site.

export function isDemo() {
  return (process.env.SITE_MODE ?? "").trim().toLowerCase() === "demo";
}

export const DEMO_PAYMENT_MESSAGE =
  "This is the demonstration copy of the Anandam Trust website, so online payment is switched off. No card, UPI or netbanking details can be entered here.";
