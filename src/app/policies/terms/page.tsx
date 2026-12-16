import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/Bits";
import { ORG, TRUST_NOTE } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms that apply to this website, its content and the donations described on it.",
  alternates: { canonical: "/policies/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Policies"
        title={<>Terms of use</>}
        intro="The rules that apply to this website and to the information on it."
        breadcrumbs={[{ label: "Terms" }]}
        tint="#fff0e5"
        accent="#a0480f"
      />
      <article className="prose-anandam shell max-w-3xl py-14">
        <p className="text-sm text-muted">Last updated: December 2026</p>

        <h2>Who we are</h2>
        <p>
          This website is operated by Anandam Trust, a public charitable trust registered in 1995 and based at{" "}
          {ORG.address.line1}, {ORG.address.line2}, {ORG.address.city} – {ORG.address.pincode}, India.
        </p>

        <h2>Using this site</h2>
        <p>
          You may read, print and share the pages here for personal, educational or charitable purposes, with the source
          credited. You may not resell the content, present it as your own, or use the Trust&apos;s name or logo in a way
          that suggests endorsement of a product or a political candidate.
        </p>

        <h2>Information and figures</h2>
        <p>
          Programme descriptions and cumulative figures are provided by the Trust and reviewed annually. Where a figure
          has not been independently verified, the page says so. If you spot an error, please tell the office so it can
          be corrected.
        </p>
        <p>{TRUST_NOTE} No person or agency is authorised to collect donations on the Trust&apos;s behalf.</p>

        <h2>Donations</h2>
        <p>
          A pledge made through this site is a statement of intent, not a payment. Online payment is being configured;
          until it is live, no money is taken by this website. Donations are completed through the Trust office, which
          issues a receipt. Tax deductibility under Section 80G depends on the Trust&apos;s current registration status —
          please confirm with the office before relying on it.
        </p>
        <p>
          Foreign contributions require FCRA registration, which the Trust does not currently hold. Please contact the
          office before transferring from outside India.
        </p>

        <h2>Photographs and stories</h2>
        <p>
          Photographs of the Home for senior citizens, the education centre, the special school and the medical
          centre were supplied by Anandam Trust and show its own residents and
          rooms; the remaining photographs are illustrative stock images or illustrations created for the site.
          depict specific residents or beneficiaries. Stories are drawn from programme notes with names and identifying
          details withheld or generalised at the Trust&apos;s request.
        </p>

        <h2>External links</h2>
        <p>
          Links to other websites are provided for convenience. The Trust does not control those sites and is not
          responsible for their content or privacy practices.
        </p>

        <h2>Liability</h2>
        <p>
          The site is provided as it is. To the extent permitted by law, the Trust is not liable for indirect losses
          arising from use of the site. Nothing here limits liability that cannot be limited under Indian law.
        </p>

        <h2>Governing law</h2>
        <p>These terms are governed by the laws of India, and the courts of Chennai have exclusive jurisdiction.</p>

        <h2>Contact</h2>
        <p>
          Questions about these terms: <a href={`mailto:${ORG.email}`}>{ORG.email}</a> or {ORG.landline}. See also the{" "}
          <Link href="/policies/privacy">privacy policy</Link> and{" "}
          <Link href="/policies/refund">donation and refund policy</Link>.
        </p>
      </article>
    </>
  );
}
