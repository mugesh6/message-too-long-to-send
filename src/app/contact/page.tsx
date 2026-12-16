import type { Metadata } from "next";
import Icon from "@/components/site/Icon";
import { CtaBand, Eyebrow, Note, PageHero } from "@/components/site/Bits";
import { EnquiryForm } from "@/components/site/Forms";
import { getSiteConfig } from "@/lib/cms/public";

export const metadata: Metadata = {
  title: "Contact and visit — Ambattur, Chennai",
  description:
    "Anandam Trust, Anna Street, Gangai Nagar, Kallikuppam, Ambattur, Chennai 600053. Call 044-26860099, 10.00 AM to 5.00 PM, Monday to Saturday.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const site = await getSiteConfig();
  const departments = [
    { label: "Admissions — the Home", people: site.contacts.admissions, note: "Elders who need a home, and families asking on their behalf." },
    { label: "Donations", people: site.contacts.donations, note: "One-off gifts, monthly giving, 80G receipts and utilisation statements." },
    { label: "Corporate & CSR", people: site.contacts.corporate, note: "Programme adoption, room funding and team volunteering days." },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Come and see the campus.</>}
        intro="The office answers the phone between 10.00 AM and 5.00 PM, Monday to Saturday; WhatsApp is picked up at any hour, every day. Visits are hosted on weekday mornings — please call first so someone is free."
        breadcrumbs={[{ label: "Contact" }]}
        tint="#e5f2ff"
        accent="#254a91"
      />

      <div className="shell grid gap-10 py-14 lg:grid-cols-[0.95fr_1.05fr] lg:py-20">
        <div>
          <div className="rounded-[16px] border border-line bg-surface p-6">
            <h2 className="text-lg font-semibold text-ink">The campus</h2>
            <address className="mt-3 space-y-3 text-sm not-italic leading-relaxed text-body">
              <p className="flex gap-3">
                <Icon name="pin" size={18} className="mt-0.5 shrink-0 text-royal" />
                <span>
                  Anandam Trust
                  <br />
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.city} – {site.address.pincode}, {site.address.state}
                </span>
              </p>
              <p className="flex gap-3">
                <Icon name="phone" size={18} className="mt-0.5 shrink-0 text-royal" />
                <a href={`tel:+91${site.landline.replace(/-/g, "")}`} className="hover:text-royal">
                  {site.landline}
                </a>
              </p>
              <p className="flex gap-3">
                <Icon name="mail" size={18} className="mt-0.5 shrink-0 text-royal" />
                <a href={`mailto:${site.email}`} className="break-all hover:text-royal">
                  {site.email}
                </a>
              </p>
              <p className="flex gap-3">
                <Icon name="clock" size={18} className="mt-0.5 shrink-0 text-royal" />
                <span>
                  {site.landlineHours}
                  <br />
                  <span className="text-xs text-muted">Visitors welcome in the same hours; Sundays by arrangement.</span>
                </span>
              </p>
            </address>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-royal"
              >
                <Icon name="pin" size={15} /> Open in Maps
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Anandam Trust, I would like to speak to someone.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink hover:bg-paper"
              >
                <Icon name="whatsapp" size={15} /> WhatsApp
              </a>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              WhatsApp opens at any hour, every day of the week — the message is read the same day, evenings and Sundays
              included. The phone above stays on office hours.
            </p>
          </div>

          <div className="mt-4 grid gap-3">
            {departments.map((d) => (
              <div key={d.label} className="rounded-[16px] border border-line bg-surface p-5">
                <p className="text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-muted">{d.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{d.note}</p>
                <div className="mt-2 space-y-1">
                  {d.people.map((p) => (
                    <a key={p.phone} href={`tel:+91${p.phone}`} className="flex items-center justify-between gap-2 text-sm text-ink hover:text-royal">
                      <span>{p.name}</span>
                      <span className="tnum text-xs font-semibold">{p.phone}</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-[16px] bg-paper p-5" id="connect">
            <h2 className="text-sm font-semibold text-ink">Social channels</h2>
            <p className="mt-1 text-xs leading-relaxed text-body">
              The Trust is consolidating its social handles. Until they are published here, please use the phone,
              WhatsApp or email above — those channels are staffed and answered. The icons in the footer link back to
              this section rather than to unverified accounts.
            </p>
          </div>
        </div>

        <div>
          <div className="rounded-[16px] border border-line bg-surface p-6 sm:p-8">
            <Eyebrow>Write to us</Eyebrow>
            <h2 className="display mt-3 text-2xl">What can we help with?</h2>
            <p className="mt-1 text-sm text-body">
              All fields marked with an asterisk are required. Your details are kept only to answer this enquiry.
            </p>
            <div className="mt-6">
              <EnquiryForm />
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[16px] border border-line bg-surface p-5">
              <h3 className="text-sm font-semibold text-ink">Arranging a visit</h3>
              <p className="mt-1 text-xs leading-relaxed text-body">
                Weekday mornings, 10.00 AM to 12.00 PM. Groups of more than five should call a week ahead. Please do not
                photograph residents or children without written consent.
              </p>
            </div>
            <div className="rounded-[16px] border border-line bg-surface p-5">
              <h3 className="text-sm font-semibold text-ink">Raising a concern</h3>
              <p className="mt-1 text-xs leading-relaxed text-body">
                If you have a concern about the care of a resident, a safeguarding issue, or the conduct of a volunteer,
                write to the Managing Trustee at {site.emailAlt} or call {site.contacts.corporate[0].phone}. Concerns are
                acknowledged within two working days.
              </p>
            </div>
          </div>

          <div className="mt-4">
            <Note>
              In a medical emergency, call 108 (Tamil Nadu ambulance service) or go to the nearest government hospital.
              Anandam&rsquo;s clinic is an outpatient facility, not an emergency department.
            </Note>
          </div>

          <div className="mt-4 overflow-hidden rounded-[16px] border border-line">
            <div className="relative grid aspect-[16/9] place-items-center bg-[#e8eef7]">
              <svg viewBox="0 0 800 450" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <rect width="800" height="450" fill="#e8eef7" />
                <g stroke="#c9d7e8" strokeWidth="2">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <line key={`h${i}`} x1="0" y1={i * 55} x2="800" y2={i * 55} />
                  ))}
                  {Array.from({ length: 15 }).map((_, i) => (
                    <line key={`v${i}`} x1={i * 58} y1="0" x2={i * 58} y2="450" />
                  ))}
                </g>
                <path d="M0 300 Q200 260 360 300 T800 270" stroke="#f5b942" strokeWidth="12" fill="none" opacity="0.7" />
                <path d="M120 0 L180 450" stroke="#ffffff" strokeWidth="18" opacity="0.9" />
                <circle cx="400" cy="225" r="26" fill="#254a91" opacity="0.15" />
                <circle cx="400" cy="225" r="11" fill="#254a91" />
                <text x="400" y="270" textAnchor="middle" fill="#142b49" fontSize="15" fontFamily="sans-serif" fontWeight="600">
                  Ambattur, Chennai
                </text>
              </svg>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="relative rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink shadow-soft"
              >
                Open the exact location in Google Maps →
              </a>
            </div>
            <p className="bg-surface px-4 py-3 text-xs text-muted">
              A static illustration, not a live map — no third-party tracking loads on this page. The link opens Google
              Maps in a new tab.
            </p>
          </div>
        </div>
      </div>

      <CtaBand
        title="The phone is the fastest route."
        text="For admissions, donations and visits, a two-minute call usually answers what an email takes a day to."
        primary={{ href: `tel:+91${site.landline.replace(/-/g, "")}`, label: `Call ${site.landline}` }}
        secondary={{ href: "/donate", label: "Donate instead" }}
      />
    </>
  );
}
