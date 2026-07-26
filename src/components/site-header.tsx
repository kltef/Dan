"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { business, nav } from "@/lib/site";
import { Container, Wordmark } from "@/components/ui";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-ground/95 backdrop-blur-sm">
      {/* Phone number rides above the nav — it is the action most visitors want. */}
      <div className="border-b border-rule bg-surface-2/60">
        <Container className="flex items-center justify-between gap-4 py-2">
          <p className="u-label hidden text-ink-faint sm:block">
            Serving {business.serviceArea}
          </p>
          <a
            href={business.phoneHref}
            className="u-label ml-auto whitespace-nowrap text-ink transition-colors hover:text-brass"
          >
            Call {business.phone}
          </a>
        </Container>
      </div>

      <Container className="flex items-center justify-between gap-6 py-4">
        <Link
          href="/"
          className="text-ink transition-colors hover:text-brass"
          aria-label={`${business.name} — home`}
        >
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`u-label relative py-2 transition-colors hover:text-brass ${
                      active ? "text-brass" : "text-ink-soft"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute -bottom-0.5 left-0 h-px w-full bg-brass" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <a
          href={business.phoneHref}
          className="u-label hidden bg-ink px-5 py-3 text-ground transition-colors hover:bg-brass lg:inline-flex"
        >
          Free estimate
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="u-label flex items-center gap-2 border border-rule-strong px-4 py-3 text-ink transition-colors hover:border-brass hover:text-brass md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t border-rule bg-surface md:hidden"
        >
          <Container>
            <ul className="flex flex-col py-2">
              {nav.map((item) => (
                <li key={item.href} className="border-b border-rule last:border-0">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-4 font-display text-xl text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={business.phoneHref}
              className="u-label mb-6 mt-2 flex items-center justify-center bg-ink px-5 py-4 text-ground"
            >
              Call {business.phone}
            </a>
          </Container>
        </nav>
      )}
    </header>
  );
}
