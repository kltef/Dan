import Image from "next/image";
import Link from "next/link";
import { business, process, recommendation, services } from "@/lib/site";
import { projects } from "@/lib/projects";
import { Container, Cta, DimensionRule, Eyebrow } from "@/components/ui";

const featured = projects.slice(0, 4);

export default function HomePage() {
  return (
    <>
      {/* ---------------------------------------------------------- hero */}
      <section className="border-b border-rule">
        <Container className="grid items-center gap-12 py-14 md:grid-cols-12 md:py-20">
          <div className="u-rise md:col-span-6 lg:col-span-5">
            <Eyebrow>Established {business.since}</Eyebrow>

            <h1 className="mt-7 font-display text-[clamp(2.75rem,7vw,4.5rem)] font-semibold">
              It starts with
              <br />
              <span className="text-brass">a vision.</span>
            </h1>

            <p className="u-measure mt-7 text-lg text-ink-soft">
              Then it takes a contractor who turns up when he said he would.
              Revival remodels kitchens, bathrooms, lanais and summer kitchens
              across {business.serviceArea} — three generations of the trade,
              and an owner who still answers the phone himself.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Cta href="/contact">Get a free estimate</Cta>
              <Cta href="/gallery" tone="outline">
                See the work
              </Cta>
            </div>

            <p className="mt-7 text-ink-faint">
              Or call{" "}
              <a
                href={business.phoneHref}
                className="border-b border-brass pb-0.5 font-medium text-ink transition-colors hover:text-brass"
              >
                {business.phone}
              </a>
            </p>
          </div>

          <div className="u-rise md:col-span-6 md:col-start-7 lg:col-span-7">
            <figure>
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
                <Image
                  src={projects[0].src}
                  alt={projects[0].alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              {/* A measured callout, the way a drawing labels what it shows. */}
              <figcaption className="mt-4 flex items-baseline gap-4">
                <span className="u-label shrink-0 text-brass">Recent work</span>
                <span className="h-px flex-1 bg-rule" />
                <span className="hidden text-sm text-ink-faint sm:block">
                  {projects[0].caption}
                </span>
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------ services */}
      <section className="py-20 md:py-28">
        <Container>
          <DimensionRule label="What we build" />

          <div className="mt-12 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-display text-[clamp(1.875rem,3.2vw,2.5rem)] font-semibold">
                Whole rooms, not just surfaces
              </h2>
              <p className="u-measure mt-5 text-ink-soft">
                Revival handles every part of a remodel — demolition, framing,
                plumbing, electrical, tile, cabinetry and finish — so there is
                one number to call when something needs answering.
              </p>
            </div>

            <ul className="grid gap-px bg-rule md:col-span-8 md:grid-cols-2">
              {services.map((service) => (
                <li key={service.title} className="bg-ground p-6 md:p-7">
                  <h3 className="font-display text-2xl font-semibold">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-ink-soft">{service.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* -------------------------------------------------------- why us */}
      <section className="bg-surface py-20 md:py-28">
        <Container>
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <Eyebrow>Why Revival</Eyebrow>
              <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3rem)] font-semibold">
                Old school about the work. Modern about the paperwork.
              </h2>
            </div>

            <dl className="grid gap-8 md:col-span-6 md:col-start-7">
              {[
                {
                  term: "Three generations of it",
                  desc: `Dan Ekberg has owned and operated his own contracting companies since ${business.since}, in a family that has been doing this work for three generations. The business runs on Christian principles, and on doing the job right the first time.`,
                },
                {
                  term: "You can see the schedule",
                  desc: "Trades are booked through professional scheduling software. You are told which crew is coming and on what day — and told again if that changes.",
                },
                {
                  term: "You can see the project",
                  desc: "An online portal shows the current state of your project, updated as the work happens, so checking on it does not require a phone call.",
                },
              ].map((item) => (
                <div key={item.term} className="border-t border-rule pt-6">
                  <dt className="font-display text-2xl font-semibold">
                    {item.term}
                  </dt>
                  <dd className="mt-3 text-ink-soft">{item.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------- process */}
      <section id="process" className="scroll-mt-32 py-20 md:py-28">
        <Container>
          <DimensionRule label="How a project runs" />

          <div className="mt-12 max-w-3xl">
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold">
              Six steps, in this order, every time
            </h2>
            <p className="u-measure mt-5 text-ink-soft">
              From the first phone call to the final walkthrough, you know where
              the project is and what happens next.
            </p>
          </div>

          <ol className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((step, i) => (
              <li key={step.title} className="border-t border-rule pt-6">
                <span className="u-label text-brass tabular-nums">
                  Step {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold">
                  {step.title}
                </h3>
                <p className="mt-3 text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* -------------------------------------------------- featured work */}
      <section className="pb-20 md:pb-28">
        <Container>
          <DimensionRule label="Selected work" />

          <div className="mt-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold">
              Recent kitchens and baths
            </h2>
            <Link
              href="/gallery"
              className="u-label border-b border-brass pb-1 text-ink transition-colors hover:text-brass"
            >
              View the full gallery
            </Link>
          </div>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((project) => (
              <li key={project.src}>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
                  <Image
                    src={project.src}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 text-sm text-ink-faint">{project.caption}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ------------------------------------------------ recommendation */}
      <section className="border-y border-invert-rule bg-invert-bg py-20 text-invert-fg md:py-28">
        <Container>
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="u-label text-invert-brass">
                <span className="mr-2 inline-block h-px w-6 translate-y-[-0.25em] bg-invert-brass align-middle" />
                The fourth business principle
              </p>
              <blockquote className="mt-8">
                <p className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.15]">
                  &ldquo;{recommendation.pullQuote}&rdquo;
                </p>
              </blockquote>
              <p className="u-measure mt-8 text-invert-fg-soft">
                It is the fourth of the four principles in Revival&rsquo;s
                employee handbook — and the one the other three answer to.
              </p>
            </div>

            <div className="md:col-span-4 md:col-start-9">
              <p className="text-invert-fg-soft">
                &ldquo;Dan is the epitome of integrity, consideration, honesty
                and professionalism. Over the course of my lifetime, there are
                perhaps only 3 people I&rsquo;ve ever known for which I could
                write this type of letter of recommendation, and Dan Ekberg is
                at the top of that list.&rdquo;
              </p>
              <div className="mt-6 border-t border-invert-rule pt-5">
                <p className="font-display text-xl">{recommendation.name}</p>
                <p className="u-label mt-2 text-invert-fg-soft">
                  {recommendation.relationship}
                </p>
              </div>
              <Link
                href="/about"
                className="u-label mt-8 inline-block border-b border-invert-brass pb-1 text-invert-fg transition-colors hover:text-invert-brass"
              >
                Read the full letter
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------ cta */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="border border-rule-strong p-10 md:p-16">
            <div className="flex flex-wrap items-end justify-between gap-8">
              <div>
                <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold">
                  Tell us what you have in mind
                </h2>
                <p className="u-measure mt-5 text-lg text-ink-soft">
                  Estimates are free and carry no obligation. We will walk the
                  space, take measurements, and put a written number in your
                  hands.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Cta href="/contact">Request an estimate</Cta>
                <Cta href={business.phoneHref} tone="outline">
                  {business.phone}
                </Cta>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
