import type { Metadata } from "next";
import { Eyebrow, PageHero } from "@/components/site/Bits";

export const metadata: Metadata = {
  title: "Image credits and licensing",
  description: "Sources and licences for the photographs and illustrations used on this website.",
  alternates: { canonical: "/credits" },
};

const stock = [
  ["education-hero.jpg", "akshayapatra", "children-india-education-classroom-876543"],
  ["education-tuition.jpg", "Pexels", "notebook-hand-pen-write-writing-2178656"],
  ["education-books.jpg", "congerdesign", "books-to-study-literature-to-learn-2158737"],
  ["education-mentor.jpg", "JhonDL", "education-student-boy-classroom-3670453"],
  ["medical-hero.jpg", "fernandozhiminaicela", "treatment-hospital-clinic-medicine-4099432"],
  ["medical-opd.jpg", "doilersanjuan", "hospital-clinic-waiting-room-chairs-5023120"],
  ["medical-pharmacy.jpg", "stevepb", "thermometer-medications-tablets-1539191"],
  ["medical-camp.jpg", "kumarsu6745_", "doctor-examining-patient-10217214"],
  ["special-hero.jpg", "FeeLoona", "christmas-background-child-tower-1864718"],
  ["special-learning.jpg", "StockSnap", "lego-blocks-toys-boy-child-people-2589872"],
  ["special-therapy.jpg", "picjumbo_com", "child-kid-play-study-color-learn-865116"],
  ["special-family.jpg", "Sunriseforever", "family-armchair-mom-sons-interior-2972218"],
  ["women-hero.jpg", "19661338", "women-workers-sewing-factory-5973744"],
  ["women-tailoring.jpg", "webentwicklerin", "sewing-kit-thread-scissors-5063401"],
  ["women-aari.jpg", "Van3ssa_", "embroidery-thread-colorful-yarn-5248183"],
  ["women-bakery.jpg", "fancycrave1", "bread-baking-fresh-home-made-food-821503"],
  ["women-hygiene.jpg", "Pexels", "craftsman-loom-craftsmanship-hands-1839920"],
  ["goshala-hero.jpg", "mdhasnatsardar", "cows-calf-farm-cattle-herd-5836457"],
  ["goshala-fodder.jpg", "WFranz", "tractor-agriculture-6672002"],
  ["goshala-visit.jpg", "Sunriseforever", "kids-field-summer-village-5406782"],
  ["comfort-hero.jpg", "sabinevanerp", "hands-old-old-age-senior-citizens-4344711"],
  ["comfort-nursing.jpg", "modovisible", "healthcare-medicine-nurse-hospital-6930981"],
];

export default function CreditsPage() {
  return (
    <>
      <PageHero
        eyebrow="Credits"
        title={<>Images, typefaces and licences.</>}
        intro="Photographs on this site are either licensed stock images, illustrations created for the site, or pictures supplied by Anandam Trust itself. The banner photographs of residents, students and staff are supplied by the Trust, taken with their consent."
        breadcrumbs={[{ label: "Image credits" }]}
        tint="#e5edf7"
        accent="#2b5486"
      />

      <div className="shell max-w-4xl py-14">
        <Eyebrow>Stock photography</Eyebrow>
        <h2 className="display mt-3 text-2xl">Pixabay Content Licence</h2>
        <p className="mt-2 text-sm leading-relaxed text-body">
          The photographs below are used under the Pixabay Content Licence, which permits free commercial use without
          attribution. Attribution is given here anyway, because photographers deserve it.
        </p>
        <div className="mt-6 overflow-hidden rounded-[16px] border border-line">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Stock photograph credits</caption>
            <thead className="bg-surface text-[0.64rem] uppercase tracking-[0.12em] text-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">File</th>
                <th scope="col" className="px-4 py-3 font-semibold">Photographer</th>
                <th scope="col" className="hidden px-4 py-3 font-semibold sm:table-cell">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-paper">
              {stock.map(([file, by, slug]) => (
                <tr key={file}>
                  <td className="px-4 py-2.5 font-mono text-xs break-all text-ink">{file}</td>
                  <td className="px-4 py-2.5 text-body">{by}</td>
                  <td className="hidden px-4 py-2.5 sm:table-cell">
                    <a href={`https://pixabay.com/photos/${slug}/`} target="_blank" rel="noopener noreferrer" className="text-xs text-royal underline">
                      pixabay.com
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Eyebrow>Supplied by the Trust</Eyebrow>
        <h2 className="display mt-3 text-2xl">Homepage banners</h2>
        <p className="mt-2 text-sm leading-relaxed text-body">
          The seven homepage banners in <code className="whitespace-nowrap rounded bg-surface px-1.5 py-0.5 text-xs">public/stock/banners/</code>{" "}
          were supplied by Anandam Trust and show its own campus, residents, students, staff and animals. They are not
          stock photographs. The palliative care banner is an architect&apos;s render of the planned building, not a
          photograph of an existing one.
        </p>
        <ul className="mt-4 space-y-1.5 text-sm text-body">
          {[
            ["campus-building.jpg", "The Anandam building on Padi Main Road, used on the home, about and initiatives pages"],
            ["banner-home.jpg", "Free home for senior citizens"],
            ["banner-education.jpg", "Free education centre"],
            ["banner-medical.jpg", "Free medical care centre"],
            ["banner-special-school.jpg", "Free special school"],
            ["banner-goshala.jpg", "Hari Goshala"],
            ["banner-women.jpg", "Women empowerment wing"],
            ["banner-palliative.jpg", "Upcoming pain and palliative care centre (architect's render)"],
          ].map(([file, label]) => (
            <li key={file} className="flex flex-wrap gap-x-2">
              <code className="text-xs text-ink">{file}</code>
              <span className="text-muted">— {label}</span>
            </li>
          ))}
        </ul>

        <h2 className="display mt-8 text-2xl">The Home for senior citizens</h2>
        <p className="mt-2 text-sm leading-relaxed text-body">
          The photographs below were supplied by Anandam Trust and show the Home, its residents, its library,
          wards, clinic and therapy room. They are not stock photographs.
        </p>
        <ul className="mt-4 space-y-1.5 text-sm text-body">
          {[
            ["home-dining.jpg", "Lunch service in the dining hall"],
            ["home-hero.jpg", "Residents at a morning gathering in the hall"],
            ["home-library.jpg", "The library corner"],
            ["home-chess.jpg", "Chess in the common room"],
            ["home-ward.jpg", "The men's ward"],
            ["home-ward-women.jpg", "The women's ward"],
            ["home-nursing.jpg", "Morning care at the bedside"],
            ["home-physio.jpg", "The physiotherapy room"],
            ["home-clinic.jpg", "The clinic desk"],
          ].map(([file, label]) => (
            <li key={file} className="flex flex-wrap gap-x-2">
              <code className="text-xs text-ink">{file}</code>
              <span className="text-muted">— {label}</span>
            </li>
          ))}
        </ul>

        <Eyebrow>Illustrations</Eyebrow>
        <h2 className="display mt-3 text-2xl">Generated for this site</h2>
        <p className="mt-2 text-sm leading-relaxed text-body">
          Two illustrations — <code className="whitespace-nowrap rounded bg-surface px-1.5 py-0.5 text-xs">comfort-dementia.jpg</code> and{" "}
          <code className="whitespace-nowrap rounded bg-surface px-1.5 py-0.5 text-xs">comfort-palliative.jpg</code> — were created with an
          image-generation model for this site. They are illustrative, contain no identifiable person, and should be
          replaced with the Trust&apos;s own photographs when available.
        </p>

        <Eyebrow>Typefaces</Eyebrow>
        <h2 className="display mt-3 text-2xl">SIL Open Font License</h2>
        <p className="mt-2 text-sm leading-relaxed text-body">
          Inter Tight (Rasmus Andersson) and Newsreader (Production Type) are self-hosted and licensed under the SIL Open
          Font License 1.1. Licence texts are in{" "}
          <code className="whitespace-nowrap rounded bg-surface px-1.5 py-0.5 text-xs">public/fonts/anandam/</code>.
        </p>

        <div className="mt-10 rounded-[16px] border border-line bg-surface p-5 text-sm leading-relaxed text-body">
          <strong className="text-ink">Replacing the imagery.</strong> The Trust is cataloguing its own archive and has
          asked that no resident or child be photographed without written consent. When approved photographs arrive,
          they should replace files in <code className="text-xs">public/stock/</code> with the same filenames so that no
          page breaks.
        </div>
      </div>
    </>
  );
}
