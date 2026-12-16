import type { Metadata } from "next";
import Icon from "@/components/site/Icon";
import { CtaBand, Eyebrow, Note, PageHero } from "@/components/site/Bits";
import { EnquiryForm } from "@/components/site/Forms";
import { ORG } from "@/content/site";

export const metadata: Metadata = {
  title: "Celebrate with us — birthdays, anniversaries and remembrance",
  description:
    "Mark a birthday, anniversary or remembrance by sponsoring a meal, a festival or a day at Anandam Trust. Photographs and a receipt are sent afterwards.",
  alternates: { canonical: "/celebrate" },
};

const ideas = [
  { title: "Sponsor a meal day", text: "Three meals for every resident, on the date of your choice. The kitchen adds a sweet on the day.", price: "from ₹2,500", icon: "home" },
  { title: "Fund a festival", text: "Pongal, Deepavali or Christmas — decorations, a special meal and a small gift for each resident.", price: "from ₹15,000", icon: "spark" },
  { title: "A school kit in someone's name", text: "Books, uniform and stationery for a child starting the academic year.", price: "from ₹500", icon: "book" },
  { title: "Remember someone", text: "A donation in memory of a family member, with a quiet acknowledgement sent to the family.", price: "any amount", icon: "heart" },
  { title: "Bring your family", text: "Spend two hours at the Home on a Saturday. Please book ahead so the staff can plan.", price: "no cost", icon: "users" },
  { title: "Send a festal hamper", text: "Bakery boxes or aari work from the Women Empowerment initiative, ordered in advance for the season.", price: "from ₹750", icon: "gift" },
];

export default function CelebratePage() {
  return (
    <>
      <PageHero
        eyebrow="Celebrate"
        title={<>Mark the day somewhere it will be felt.</>}
        intro="A birthday that funds a week of meals. A wedding anniversary that puts a school kit in a child's hands. We will send you photographs — with consent — and a receipt."
        breadcrumbs={[{ href: "/get-involved", label: "Get involved" }, { label: "Celebrate" }]}
        tint="#ede5fa"
        accent="#5b3a99"
        image="/stock/home-hero.jpg"
        imageAlt="Residents and volunteers gathered for a morning programme at the Home"
      />

      <section className="shell py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Eyebrow>Six ideas</Eyebrow>
            <h2 className="display mt-3 text-[clamp(1.7rem,1.3rem+1.7vw,2.4rem)]">Choose the size of the gesture.</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {ideas.map((idea) => (
                <article key={idea.title} className="flex h-full flex-col rounded-[16px] border border-line bg-surface p-5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#ede5fa] text-[#5b3a99]">
                    <Icon name={idea.icon} size={19} />
                  </span>
                  <h3 className="mt-3 font-semibold text-ink">{idea.title}</h3>
                  <p className="mt-1 flex-1 text-sm leading-relaxed text-body">{idea.text}</p>
                  <span className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#5b3a99]">{idea.price}</span>
                </article>
              ))}
            </div>
            <div className="mt-4">
              <Note>
                Prices are indicative; the office confirms the exact amount for your date. Photographs of residents and
                children are only shared with written consent and never on social media without a separate agreement.
              </Note>
            </div>

            <div className="mt-8 rounded-[16px] border border-line bg-paper p-6">
              <Eyebrow>How it works</Eyebrow>
              <ol className="mt-3 grid gap-3 sm:grid-cols-3">
                {[
                  ["Tell us the date", "And how many people you are marking it with."],
                  ["We confirm the plan", "Cost, menu, gifts and what consent allows."],
                  ["You get the proof", "Receipt, photographs and a short note on the day."],
                ].map(([t, d], i) => (
                  <li key={t}>
                    <span className="tnum text-xs font-semibold text-[#5b3a99]">0{i + 1}</span>
                    <p className="mt-1 text-sm font-semibold text-ink">{t}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">{d}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="rounded-[16px] border border-line bg-surface p-6 lg:sticky lg:top-24 lg:self-start">
            <h2 className="text-xl font-semibold text-ink">Plan an occasion</h2>
            <p className="mt-1 text-sm text-body">Tell us the date and the occasion; the office will call to arrange it.</p>
            <div className="mt-5">
              <EnquiryForm reason="Celebrate an occasion" />
            </div>
            <p className="mt-4 border-t border-line pt-4 text-xs text-muted">
              Or call the donations desk on{" "}
              <a className="font-semibold text-ink underline" href={`tel:+91${ORG.contacts.donations[0].phone}`}>
                {ORG.contacts.donations[0].phone}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="A day that keeps going after the cake."
        text="Festival sponsorships are the easiest way to give once a year and see exactly what it paid for."
      />
    </>
  );
}
