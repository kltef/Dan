import type { Metadata } from "next";
import { business, recommendation, reviews } from "@/lib/site";
import { Container, Cta, DimensionRule } from "@/components/ui";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "What customers say about Revival Contracting & Remodeling, plus a thirty-year letter of recommendation for owner Dan Ekberg.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="In their own words"
        title="What it is like to have us in your house"
        intro="A remodel means strangers in your home for weeks. These are from people who went through it."
      />

      {/* -------------------------------------------------------- reviews */}
      <section className="py-20 md:py-28">
        <Container>
          <DimensionRule label="Customer reviews" />

          <ul className="mt-12 flex flex-col gap-16">
            {reviews.map((review) => (
              <li key={review.name} className="grid gap-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  <p className="font-display text-3xl font-semibold">
                    {review.name}
                  </p>
                  <p className="u-label mt-3 text-ink-faint">
                    {review.project}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {review.tags.map((tag) => (
                      <li
                        key={tag}
                        className="u-label border border-rule px-3 py-2 text-ink-soft"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <blockquote className="md:col-span-8">
                  <p className="font-display text-[clamp(1.375rem,2.6vw,1.875rem)] font-medium leading-[1.35]">
                    &ldquo;{review.body}&rdquo;
                  </p>
                </blockquote>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* --------------------------------------------------------- letter */}
      <section className="border-y border-invert-rule bg-invert-bg py-20 text-invert-fg md:py-28">
        <Container>
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="u-label text-invert-brass">
                <span className="mr-2 inline-block h-px w-6 translate-y-[-0.25em] bg-invert-brass align-middle" />
                Letter of recommendation
              </p>
              <p className="mt-8 font-display text-2xl">
                {recommendation.name}
              </p>
              <p className="u-label mt-3 text-invert-fg-soft">
                {recommendation.relationship}
              </p>
            </div>

            <div className="md:col-span-7 md:col-start-6">
              <blockquote className="flex flex-col gap-5 text-lg text-invert-fg-soft">
                {recommendation.paragraphs.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </blockquote>
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------ leave one */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-6">
              <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold">
                Worked with us before?
              </h2>
              <p className="u-measure mt-5 text-lg text-ink-soft">
                Reviews are how most of our neighbours find us. If Revival has
                worked on your home, we would be grateful if you posted a few
                honest lines.
              </p>
              <div className="mt-8 flex flex-wrap gap-6">
                <a
                  href={business.social.facebook}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="u-label border-b border-brass pb-1 text-ink transition-colors hover:text-brass"
                >
                  Review us on Facebook
                </a>
                <a
                  href={business.social.instagram}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="u-label border-b border-brass pb-1 text-ink transition-colors hover:text-brass"
                >
                  Follow on Instagram
                </a>
              </div>
            </div>

            <div className="md:col-span-5 md:col-start-8">
              <div className="border border-rule-strong p-8">
                <h2 className="font-display text-2xl font-semibold">
                  Thinking about a project?
                </h2>
                <p className="mt-4 text-ink-soft">
                  Estimates are free and carry no obligation.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Cta href="/contact">Get an estimate</Cta>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
