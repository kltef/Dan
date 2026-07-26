# Revival Contracting & Remodeling

Website for Revival Contracting & Remodeling — a third-generation residential
contractor working in Wildwood and The Villages, Florida.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

## Pages

| Route      | What's on it                                                                                   |
| ---------- | ---------------------------------------------------------------------------------------------- |
| `/`        | Hero, services, why Revival, the six-step process, selected work, the letter of recommendation  |
| `/about`   | Company story, the four business principles, the full letter, scope of work                     |
| `/gallery` | 19 project photos, filterable by category, with a keyboard-navigable lightbox                   |
| `/reviews` | Customer reviews and the letter of recommendation                                               |
| `/contact` | Phone, address, service area and the estimate request form                                      |

## Where the content lives

Copy and business facts are centralised so they can be edited without touching
layout code:

- `src/lib/site.ts` — phone, address, service area, services, process steps,
  reviews, the recommendation letter
- `src/lib/projects.ts` — gallery photos with captions, alt text and categories
- `public/projects/` — the project photography itself

## Contact form delivery

The estimate form posts to a Server Action (`src/app/contact/actions.ts`) that
validates the input, drops honeypot submissions, and then delivers the enquiry
through whichever channel is configured in the environment:

1. `CONTACT_WEBHOOK_URL` — posts `{ subject, body }` as JSON to any endpoint
   (Zapier, Make, a CRM webhook). Checked first.
2. `RESEND_API_KEY` + `CONTACT_TO_EMAIL` + `CONTACT_FROM_EMAIL` — sends the
   enquiry as email via [Resend](https://resend.com).

**If neither is configured the form does not pretend to succeed.** It tells the
visitor the form is not connected yet and asks them to call instead, so no
enquiry is silently lost. Copy `.env.example` to `.env.local` and fill in one of
the two options before going live.

## Design system

Tokens are defined as CSS custom properties in `src/app/globals.css` and exposed
to Tailwind through `@theme inline`, so every colour is referenced by role
(`bg-ground`, `text-ink-soft`, `border-rule`, `text-brass`) rather than by
literal value.

- **Palette** — cypress green-black, Central Florida limestone, and an aged
  brass accent taken from cabinet hardware. Neutrals carry a slight green bias
  so they sit with the accent rather than against it.
- **Type** — Fraunces for display, Archivo for body and labels, both self-hosted
  via `next/font`. Base body size is 17px; the audience skews 55+.
- **Themes** — light and dark are both designed. The palette follows
  `prefers-color-scheme`, and a `data-theme="light"` / `data-theme="dark"`
  attribute on `<html>` overrides it in either direction if a toggle is added
  later.
- **Dimension rules** — section dividers are modelled on the callouts in a set
  of construction drawings: a hairline closed by tick marks with a label naming
  what follows (`DimensionRule` in `src/components/ui.tsx`).

## Photography

Project photos are Revival's own, carried over from the previous site. Captions
and alt text describe only what is visible in each image. The gallery
deliberately includes before and mid-demolition shots alongside finished rooms.
