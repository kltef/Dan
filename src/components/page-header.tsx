import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui";

export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-rule">
      <Container className="py-14 md:py-20">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-7 max-w-4xl font-display text-[clamp(2.5rem,6vw,4rem)] font-semibold">
          {title}
        </h1>
        {intro && (
          <p className="u-measure mt-7 text-lg text-ink-soft">{intro}</p>
        )}
        {children}
      </Container>
    </section>
  );
}
