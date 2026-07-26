import { business } from "@/lib/site";
import { Container, Cta, Eyebrow } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="py-24 md:py-36">
      <Container>
        <Eyebrow>Page not found</Eyebrow>
        <h1 className="mt-7 max-w-3xl font-display text-[clamp(2.5rem,6vw,4rem)] font-semibold">
          That page isn&rsquo;t here
        </h1>
        <p className="u-measure mt-7 text-lg text-ink-soft">
          The link may be out of date. Head back to the home page, or call{" "}
          {business.phone} and we will point you at what you were looking for.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Cta href="/">Back to home</Cta>
          <Cta href="/gallery" tone="outline">
            See the work
          </Cta>
        </div>
      </Container>
    </section>
  );
}
