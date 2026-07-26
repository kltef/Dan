import Link from "next/link";
import { business, nav, services } from "@/lib/site";
import { Container, DatumMark } from "@/components/ui";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-invert-rule bg-invert-bg text-invert-fg">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="flex items-center gap-3">
              <DatumMark className="h-7 w-7 text-invert-brass" />
              <span className="font-display text-2xl font-semibold">
                Revival
              </span>
            </span>
            <p className="u-measure mt-5 text-invert-fg-soft">
              A third-generation residential contractor working in{" "}
              {business.serviceArea}. Owned and operated by Dan Ekberg, who has
              run his own contracting companies since {business.since}.
            </p>
            <p className="mt-6 font-display text-xl text-invert-brass">
              {business.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="u-label text-invert-fg-soft">Pages</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-invert-fg transition-colors hover:text-invert-brass"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="u-label text-invert-fg-soft">Get in touch</h2>
            <ul className="mt-5 flex flex-col gap-4">
              <li>
                <a
                  href={business.phoneHref}
                  className="font-display text-2xl text-invert-fg transition-colors hover:text-invert-brass"
                >
                  {business.phone}
                </a>
              </li>
              <li className="text-invert-fg-soft">
                <address className="not-italic">
                  {business.address.street}, {business.address.unit}
                  <br />
                  {business.address.city}, {business.address.state}{" "}
                  {business.address.zip}
                </address>
              </li>
              <li className="flex gap-6 pt-1">
                <a
                  href={business.social.facebook}
                  className="u-label text-invert-fg-soft transition-colors hover:text-invert-brass"
                  rel="noreferrer noopener"
                  target="_blank"
                >
                  Facebook
                </a>
                <a
                  href={business.social.instagram}
                  className="u-label text-invert-fg-soft transition-colors hover:text-invert-brass"
                  rel="noreferrer noopener"
                  target="_blank"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-invert-rule pt-8">
          <h2 className="sr-only">Services</h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {services.map((s) => (
              <li key={s.title} className="u-label text-invert-fg-soft">
                {s.title}
              </li>
            ))}
          </ul>
          <p className="u-label mt-8 text-invert-fg-soft">
            © {year} {business.name}
          </p>
        </div>
      </Container>
    </footer>
  );
}
