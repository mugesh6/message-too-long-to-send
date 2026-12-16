// The site ships as a review copy: the give desk is shown, but no payment can be
// taken and the site stays out of search engines until the Trust turns live
// payments on. Activating live means setting SITE_MODE=live on the server together
// with the CCAvenue credentials — nothing in a fresh deploy can charge a card by
// accident.

export const siteMode = () => (process.env.SITE_MODE ?? "demo").trim().toLowerCase();

export function isDemo() {
  return siteMode() !== "live";
}

export const DEMO_PAYMENT_MESSAGE =
  "This is the demonstration copy of the Anandam Trust website, so online payment is switched off. No card, UPI or netbanking details can be entered here.";
