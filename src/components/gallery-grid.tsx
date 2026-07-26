"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { categories, projects, type ProjectCategory } from "@/lib/projects";

type Filter = ProjectCategory | "All";

const filters: Filter[] = ["All", ...categories];

export function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const shown = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter],
  );

  const close = useCallback(() => {
    setOpenIndex(null);
    lastFocused.current?.focus();
  }, []);

  const step = useCallback(
    (delta: number) => {
      setOpenIndex((current) => {
        if (current === null) return current;
        return (current + delta + shown.length) % shown.length;
      });
    },
    [shown.length],
  );

  useEffect(() => {
    if (openIndex === null) return;

    closeButtonRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [openIndex, close, step]);

  const active = openIndex === null ? null : shown[openIndex];

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-3 border-b border-rule pb-6">
        <span className="u-label mr-3 text-ink-faint">Filter</span>
        {filters.map((option) => {
          const selected = option === filter;
          const count =
            option === "All"
              ? projects.length
              : projects.filter((p) => p.category === option).length;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setFilter(option);
                setOpenIndex(null);
              }}
              className={`u-label px-4 py-3 transition-colors ${
                selected
                  ? "bg-ink text-ground"
                  : "border border-rule text-ink-soft hover:border-brass hover:text-brass"
              }`}
            >
              {option}
              <span className="ml-2 tabular-nums opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((project, index) => (
          <li key={project.src}>
            <button
              type="button"
              onClick={(event) => {
                lastFocused.current = event.currentTarget;
                setOpenIndex(index);
              }}
              className="group block w-full text-left"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
                <Image
                  src={project.src}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="u-label shrink-0 text-brass">
                  {project.category}
                </span>
                <span className="h-px flex-1 bg-rule" />
              </div>
              <p className="mt-2 text-sm text-ink-soft">{project.caption}</p>
            </button>
          </li>
        ))}
      </ul>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          className="fixed inset-0 z-50 flex flex-col bg-invert-bg/97 p-4 md:p-8"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="flex items-center justify-between gap-6">
            <p className="u-label text-invert-brass">{active.category}</p>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={close}
              className="u-label border border-invert-rule px-4 py-3 text-invert-fg transition-colors hover:border-invert-brass hover:text-invert-brass"
            >
              Close
            </button>
          </div>

          <figure className="flex min-h-0 flex-1 flex-col items-center justify-center gap-5 py-6">
            <div className="relative h-full max-h-[70vh] w-full max-w-5xl">
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <figcaption className="text-center text-invert-fg-soft">
              {active.caption}
            </figcaption>
          </figure>

          <div className="flex items-center justify-between gap-6">
            <button
              type="button"
              onClick={() => step(-1)}
              className="u-label border border-invert-rule px-5 py-3 text-invert-fg transition-colors hover:border-invert-brass hover:text-invert-brass"
            >
              ← Previous
            </button>
            <p className="u-label tabular-nums text-invert-fg-soft">
              {openIndex! + 1} / {shown.length}
            </p>
            <button
              type="button"
              onClick={() => step(1)}
              className="u-label border border-invert-rule px-5 py-3 text-invert-fg transition-colors hover:border-invert-brass hover:text-invert-brass"
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </>
  );
}
