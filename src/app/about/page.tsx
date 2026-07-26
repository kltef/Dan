import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { business, process, recommendation, services } from "@/lib/site";
import { projects } from "@/lib/projects";
import { Container, Cta, DimensionRule, Eyebrow } from "@/components/ui";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "About",
  description:
    "Revival Contracting & Remodeling is a third-generation residential contractor in Wildwood, Florida, owned by Dan Ekberg, who has run his own contracting companies since 1986.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    term: "Attention to detail",
    desc: "The parts of a remodel nobody photographs — the blocking behind the tile, the slope of a shower pan, the way a cabinet run meets an out-of-square wall — are the parts that decide whether the finished room holds up.",
  },
  {
    term: "Quality workmanship",
    desc: "Dan is old school about the trade and insists on doing things right the first time. Every subcontractor's work is checked before the next one starts.",
  },
  {
    term: "Timely execution",
    desc: "A remodel takes over your house while it runs. Finishing on schedule is not a nicety — it is most of what you are buying.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow={`Contracting since ${business.since}`}
        title="A third-generation contractor, working one county at a time"
        intro={`Revival Contracting & Remodeling is owned and operated by Dan Ekberg, who has run his own contracting companies since ${business.since}. The company works exclusively in ${business.serviceArea} — close enough that Dan is on the job site, not on a phone three counties away.`}
      />

      {/* ---------------------------------------------------------- story */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-14 md:grid-cols-12">
            <div className="md:col-span-7">
              <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold">
                What we can do for you
              </h2>
              <div className="u-measure mt-6 flex flex-col gap-5 text-lg text-ink-soft">
                <p>
                  Revival&rsquo;s services are based on relentless attention to
                  detail, quality workmanship and efficient, timely execution of
                  your project. We handle all aspects of remodeling: custom
                  designed kitchens and bathrooms, architecturally inspired
                  additions, summer kitchens, all the way to replacing your
                  roof, flooring and cabinets.
                </p>
                <p>
                  The company operates as a multi-faceted residential contractor
                  built on Christian principles, with three generations of
                  experience behind it and quality and timeliness treated as the
                  essence of the job rather than a bonus.
                </p>
                <p>
                  Whatever the project, from the initial contact for a
                  no-obligation estimate through to the final walkthrough, you
                  can be assured Revival is handling your needs and requests to
                  the best of our ability.
                </p>
              </div>

              <div className="mt-10">
                <Cta href="/contact">Request a free estimate</Cta>
              </div>
            </div>

            <div className="md:col-span-5">
              <figure>
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-2">
                  <Image
                    src={projects[2].src}
                    alt={projects[2].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-4 text-sm text-ink-faint">
                  {projects[2].caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      {/* ----------------------------------------------------- principles */}
      <section className="bg-surface py-20 md:py-28">
        <Container>
          <Eyebrow>What the work is based on</Eyebrow>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3rem)] font-semibold">
            Three things, and then a fourth that outranks them
          </h2>

          <dl className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {principles.map((item, i) => (
              <div key={item.term} className="border-t border-rule pt-6">
                <span className="u-label text-brass tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <dt className="mt-4 font-display text-2xl font-semibold">
                  {item.term}
                </dt>
                <dd className="mt-3 text-ink-soft">{item.desc}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-14 border-t-2 border-brass pt-8">
            <span className="u-label text-brass tabular-nums">04</span>
            <p className="mt-4 max-w-3xl font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-[1.2]">
              &ldquo;In the end, no matter the cost, always do the right thing
              by the customer.&rdquo;
            </p>
            <p className="u-measure mt-5 text-ink-soft">
              The fourth of the four business principles in Revival&rsquo;s
              employee handbook. It is the one that decides the arguments.
            </p>
          </div>
        </Container>
      </section>

      {/* -------------------------------------------------------- letter */}
      <section className="py-20 md:py-28">
        <Container>
          <DimensionRule label="A letter of recommendation" />

          <div className="mt-12 grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold">
                Thirty years of knowing someone
              </h2>
              <div className="mt-6 border-t border-rule pt-5">
                <p className="font-display text-xl">{recommendation.name}</p>
                <p className="u-label mt-2 text-ink-faint">
                  {recommendation.relationship}
                </p>
              </div>
            </div>

            <div className="md:col-span-7 md:col-start-6">
              <div className="flex flex-col gap-5 text-lg text-ink-soft">
                {recommendation.paragraphs.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------ services */}
      <section className="pb-20 md:pb-28">
        <Container>
          <DimensionRule label="Scope of work" />
          <ul className="mt-12 grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.title} className="bg-ground p-6 md:p-7">
                <h3 className="font-display text-2xl font-semibold">
                  {service.title}
                </h3>
                <p className="mt-3 text-ink-soft">{service.body}</p>
              </li>
            ))}
          </ul>

          <p className="u-label mt-8 text-ink-faint">
            {process.length} steps from first call to final walkthrough —{" "}
            <Link
              href="/#process"
              className="border-b border-brass pb-0.5 text-ink transition-colors hover:text-brass"
            >
              see the process
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
