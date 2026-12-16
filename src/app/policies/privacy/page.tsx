import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/Bits";
import { ORG } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Anandam Trust collects through this website, why, and how to ask for it to be removed.",
  alternates: { canonical: "/policies/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Policies"
        title={<>Privacy policy</>}
        intro="This site collects very little. This page says exactly what, in plain language."
        breadcrumbs={[{ label: "Privacy" }]}
        tint="#e5f2ff"
        accent="#254a91"
      />
      <article className="prose-anandam shell max-w-3xl py-14">
        <p className="text-sm text-muted">Last updated: December 2026</p>

        <h2>What we collect</h2>
        <ul>
          <li>The name, email, phone number, topic and message you type into a contact, volunteer, pledge or newsletter form.</li>
          <li>Nothing else. There is no account system, no advertising tracker and no analytics script on this site.</li>
        </ul>

        <h2>Why we collect it</h2>
        <p>
          Only to answer your enquiry, arrange a donation or visit, or send the monthly letter you asked for. We do not
          use it for anything else and we do not build profiles.
        </p>

        <h2>Who sees it</h2>
        <p>
          The Trust office staff who need it to respond. We do not sell, rent or share your details with third parties.
          If a form is delivered through a mailing or CRM service, that provider processes it only on our instructions.
        </p>

        <h2>Cookies and third parties</h2>
        <p>
          This site sets no advertising or analytics cookies. Links to Google Maps and WhatsApp open in a new tab and
          load only when you click them; those services then apply their own privacy policies.
        </p>

        <h2>How long we keep it</h2>
        <p>
          Enquiries are kept for up to two years so that a conversation can be picked up again. Newsletter addresses are
          kept until you unsubscribe. Donation records are kept for the period required by Indian tax and trust law.
        </p>

        <h2>Your choices</h2>
        <ul>
          <li>Ask us what we hold about you, and ask for a copy.</li>
          <li>Ask us to correct or delete it, unless we are legally required to keep it.</li>
          <li>Unsubscribe from the newsletter from any issue, or by calling the office.</li>
        </ul>
        <p>
          Write to <a href={`mailto:${ORG.email}`}>{ORG.email}</a> or call {ORG.landline}. We respond within a month.
        </p>

        <h2>Residents, students and beneficiaries</h2>
        <p>
          Personal information about residents, students and beneficiaries is never published without written consent.
          Where a story is told on this site, names and identifying details are withheld or generalised. Photographs of
          residents or children are not taken without written consent, and are never sold or licensed.
        </p>

        <h2>Children</h2>
        <p>
          Forms on this site are intended for adults. We do not knowingly collect information from a child under 18
          without a parent or guardian&apos;s involvement.
        </p>

        <h2>Changes</h2>
        <p>
          If this policy changes, the date at the top changes with it. See also our{" "}
          <Link href="/policies/terms">terms of use</Link> and <Link href="/policies/refund">donation and refund policy</Link>.
        </p>
      </article>
    </>
  );
}
