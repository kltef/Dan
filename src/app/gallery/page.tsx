import type { Metadata } from "next";
import { business } from "@/lib/site";
import { projects } from "@/lib/projects";
import { Container, Cta } from "@/components/ui";
import { PageHeader } from "@/components/page-header";
import { GalleryGrid } from "@/components/gallery-grid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Completed kitchens, bathrooms and interiors by Revival Contracting & Remodeling in Wildwood and The Villages, Florida — plus the demolition shots in between.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${projects.length} projects`}
        title="The finished rooms, and the mess that came first"
        intro="Most galleries only show the last day of the job. These include the before shots and the mid-demolition photos too, because that is the part of a remodel you actually live through."
      />

      <section className="py-14 md:py-20">
        <Container>
          <GalleryGrid />
        </Container>
      </section>

      <section className="pb-20 md:pb-28">
        <Container>
          <div className="border border-rule-strong p-10 md:p-14">
            <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold">
              Want something like one of these?
            </h2>
            <p className="u-measure mt-5 text-lg text-ink-soft">
              Bring us a photo, a magazine clipping or a rough idea. Estimates
              are free and carry no obligation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Cta href="/contact">Request an estimate</Cta>
              <Cta href={business.phoneHref} tone="outline">
                {business.phone}
              </Cta>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
