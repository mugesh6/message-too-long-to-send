import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/Bits";
import { ORG } from "@/content/site";

export const metadata: Metadata = {
  title: "Donation and refund policy",
  description: "How Anandam Trust handles donations, errors, duplicate payments, refunds and monthly gifts.",
  alternates: { canonical: "/policies/refund" },
};

export default function RefundPage() {
  return (
    <>
      <PageHero
        eyebrow="Policies"
        title={<>Donation and refund policy</>}
        intro="Donations are voluntary, and a mistake should not cost you money. Here is how we handle both."
        breadcrumbs={[{ label: "Refund policy" }]}
        tint="#e6f5ec"
        accent="#1f6b4a"
      />
      <article className="prose-anandam shell max-w-3xl py-14">
        <p className="text-sm text-muted">Last updated: December 2026</p>

        <h2>Donations are voluntary</h2>
        <p>
          A gift to Anandam Trust is a voluntary contribution to a registered public charitable trust. It is not a
          purchase, and no goods or services are supplied in return beyond a receipt and, where requested, a
          utilisation summary.
        </p>

        <h2>No online payment yet</h2>
        <p>
          This website does not take payments. Pledges submitted here are passed to the office, which calls you to
          complete the transfer. If you have made a pledge and do not wish to proceed, simply say so on the call — no
          payment will have been taken.
        </p>

        <h2>Duplicates and errors</h2>
        <p>
          If you are charged twice, charged the wrong amount, or transferred to the wrong account by mistake, contact the
          office within 14 days. We will verify the transaction and refund the erroneous amount to the original payment
          method within 10 working days of confirmation. Bank charges imposed by your bank are outside our control.
        </p>

        <h2>Change of mind</h2>
        <p>
          If you have donated and want the gift returned, write to the office within 14 days. Where the funds have not
          yet been spent on the programme you named, the Trust will refund them. Where they have already been applied —
          for example to a school fee already paid — the Trust will explain what the money did and discuss alternatives.
        </p>

        <h2>Monthly giving</h2>
        <p>
          A standing instruction or UPI mandate can be cancelled at any time by telling the office or your bank. Please
          cancel at least three working days before the next debit. Amounts debited before cancellation are treated as
          received donations.
        </p>

        <h2>Receipts and 80G</h2>
        <p>
          Every gift is receipted. An 80G receipt is issued with the Trust&apos;s registration details. If a receipt is
          wrong or missing, tell the office and a corrected receipt will be issued. Refunds will require the original
          receipt to be cancelled.
        </p>

        <h2>How to reach us</h2>
        <p>
          Donations desk: 94449 53268 or 97104 46131. Office: {ORG.landline}, {ORG.landlineHours}. Email{" "}
          <a href={`mailto:${ORG.email}`}>{ORG.email}</a>. Please quote the date, amount and payment reference.
        </p>

        <h2>Related</h2>
        <p>
          See the <Link href="/policies/privacy">privacy policy</Link> and{" "}
          <Link href="/policies/terms">terms of use</Link>.
        </p>
      </article>
    </>
  );
}
