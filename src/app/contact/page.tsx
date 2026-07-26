import type { Metadata } from "next";
import { business, process } from "@/lib/site";
import { Container, DimensionRule } from "@/components/ui";
import { PageHeader } from "@/components/page-header";
import { EstimateForm } from "@/components/estimate-form";

export const metadata: Metadata = {
  title: "Contact",
  description: `Request a free, no-obligation remodeling estimate from Revival Contracting & Remodeling, or call ${business.phone}. Serving Wildwood and The Villages, Florida.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Free, no obligation"
        title="Let’s talk about your project"
        intro="Call and you will get a person, not a queue. Or send the details below and we will come back to you — usually within one business day."
      />

      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-14 md:grid-cols-12">
            {/* ------------------------------------------------ details */}
            <div className="md:col-span-4">
              <h2 className="u-label text-ink-faint">Call</h2>
              <a
                href={business.phoneHref}
                className="mt-4 block font-display text-[clamp(2rem,4vw,2.75rem)] font-semibold transition-colors hover:text-brass"
              >
                {business.phone}
              </a>

              <div className="mt-10 border-t border-rule pt-6">
                <h2 className="u-label text-ink-faint">Office</h2>
                <address className="mt-4 not-italic text-ink-soft">
                  {business.address.street}
                  <br />
                  {business.address.unit}
                  <br />
                  {business.address.city}, {business.address.state}{" "}
                  {business.address.zip}
                </address>
              </div>

              <div className="mt-10 border-t border-rule pt-6">
                <h2 className="u-label text-ink-faint">Service area</h2>
                <p className="mt-4 text-ink-soft">
                  We work exclusively in {business.serviceArea}. Staying close
                  is what lets us be on site rather than on the phone.
                </p>
              </div>

              <div className="mt-10 border-t border-rule pt-6">
                <h2 className="u-label text-ink-faint">Follow</h2>
                <ul className="mt-4 flex flex-col gap-3">
                  <li>
                    <a
                      href={business.social.facebook}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-ink-soft transition-colors hover:text-brass"
                    >
                      Facebook
                    </a>
                  </li>
                  <li>
                    <a
                      href={business.social.instagram}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-ink-soft transition-colors hover:text-brass"
                    >
                      Instagram
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* --------------------------------------------------- form */}
            <div className="md:col-span-7 md:col-start-6">
              <DimensionRule label="Request an estimate" />
              <div className="mt-10">
                <EstimateForm />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ----------------------------------------------- what happens next */}
      <section className="pb-20 md:pb-28">
        <Container>
          <DimensionRule label="What happens after you send this" />
          <ol className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-3">
            {process.slice(0, 3).map((step, i) => (
              <li key={step.title} className="border-t border-rule pt-6">
                <span className="u-label text-brass tabular-nums">
                  Step {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-4 font-display text-2xl font-semibold">
                  {step.title}
                </h2>
                <p className="mt-3 text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
