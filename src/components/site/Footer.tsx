import Link from "next/link";
import Icon from "./Icon";
import { Logo } from "./Logo";
import { TRUST_NOTE } from "@/content/site";
import type { SiteConfig } from "@/lib/cms/types";
export default function Footer({ site }: { site: SiteConfig }) {
  const socials = site.socials;
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 bg-ink text-[#dfe6f0]">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo inverse logo={site.logo} />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            A free home for senior citizens, and six more initiatives of care in Ambattur, Chennai — education, health,
            special education, women&apos;s livelihoods, animal care and pain and palliative care.
          </p>
          <p className="mt-4 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs leading-relaxed text-[#d3dceb]">
            {TRUST_NOTE}
          </p>
          <div className="mt-6 flex gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={`${s.label} — ask the office for our handle`}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-[0.62rem] font-semibold uppercase tracking-wider transition-colors hover:border-gold hover:text-gold"
              >
                {s.label.slice(0, 2)}
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer — explore">
          <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#dbe3ef]">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              ["/about", "About the Trust"],
              ["/initiatives", "Our initiatives"],
              ["/impact", "Impact & stories"],
              ["/gallery", "Gallery"],
              ["/news", "News"],
              ["/newsletters", "Newsletters"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="transition-colors hover:text-gold">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer — get involved">
          <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#dbe3ef]">Get involved</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              ["/donate", "Donate"],
              ["/volunteer", "Volunteer"],
              ["/csr", "Corporate partnerships"],
              ["/celebrate", "Celebrate with us"],
              ["/get-involved", "All the ways to help"],
              ["/search", "Search"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="transition-colors hover:text-gold">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#dbe3ef]">Visit & contact</h2>
          <address className="mt-4 space-y-3 text-sm not-italic leading-relaxed">
            <p>
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.address.city} – {site.address.pincode}
            </p>
            <p>
              <a href={`tel:+91${site.landline.replace(/-/g, "")}`} className="flex items-center gap-2 hover:text-gold">
                <Icon name="phone" size={15} /> {site.landline}
              </a>
              <a href={`mailto:${site.email}`} className="mt-2 flex items-center gap-2 break-all hover:text-gold">
                <Icon name="mail" size={15} /> {site.email}
              </a>
            </p>
            <p className="text-xs text-[#dbe3ef]">{site.landlineHours}</p>
          </address>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:underline"
          >
            Get directions <Icon name="arrow" size={15} />
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-4 py-6 pb-24 text-xs text-[#dbe3ef] md:flex-row md:items-center md:justify-between md:pb-6">
          <p>© {year} Anandam Trust, Chennai. Registered public charitable trust, est. 1995.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/policies/privacy" className="hover:text-gold">
              Privacy
            </Link>
            <Link href="/policies/terms" className="hover:text-gold">
              Terms
            </Link>
            <Link href="/policies/refund" className="hover:text-gold">
              Refund policy
            </Link>
            <Link href="/credits" className="hover:text-gold">
              Image credits
            </Link>
            <a href="#main" className="hover:text-gold">
              Back to top
            </a>
          </div>
        </div>
        <div className="shell pb-8 text-[0.68rem] leading-relaxed text-[#d3dceb]">
          Photographs of the Home for senior citizens, the education centre, the special school, the medical centre
          and the Women Empowerment initiative were supplied by
          Anandam Trust and show its own residents, students and rooms; the remaining photographs are illustrative
          stock images, used while the Trust&apos;s wider archive is catalogued. Figures are cumulative and reviewed annually.
        </div>
      </div>
    </footer>
  );
}
