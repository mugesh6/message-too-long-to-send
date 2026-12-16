import type { Metadata } from "next";
import GalleryGrid from "@/components/site/GalleryGrid";
import { CtaBand, Note, PageHero } from "@/components/site/Bits";
import { gallery } from "@/content/stories";

export const metadata: Metadata = {
  title: "Gallery — ordinary days at Anandam",
  description:
    "Photographs from the seven wings of Anandam Trust: the Home, the tuition centre, the clinic, the special school, the women's wing, Hari Goshala and the campus.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={<>Ordinary days, in pictures.</>}
        intro="The kitchen at one o'clock, the clinic at nine, the tailoring room mid-batch. No staged handovers — just the campus doing its work."
        breadcrumbs={[{ label: "Gallery" }]}
        tint="#e5edf7"
        accent="#2b5486"
      />
      <div className="shell py-12 lg:py-16">
        <div className="mb-8">
          <Note>
            Most of these are illustrative stock photographs, used while the Trust catalogues its own approved
            archive. The photographs of the Home for senior citizens were supplied by Anandam Trust and show
            its own residents, wards, library and clinic. See the{" "}
            <a className="underline" href="/credits">
              image credits
            </a>{" "}
            page for sources and licences.
          </Note>
        </div>
        <GalleryGrid items={gallery} />
      </div>
      <CtaBand
        title="Come and see it in person."
        text="The office arranges campus visits on weekday mornings. Residents and children are not a display, so visits are hosted, not self-guided."
        primary={{ href: "/contact", label: "Arrange a visit" }}
        secondary={{ href: "/get-involved", label: "Volunteer instead" }}
      />
    </>
  );
}
