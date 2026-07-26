import type { Metadata } from "next";
import { Archivo, Fraunces } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { business } from "@/lib/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});

const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
});

const siteUrl = "https://www.revival-contracting.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${business.name} | Remodeling in ${business.serviceArea}`,
    template: `%s | ${business.name}`,
  },
  description:
    "Third-generation residential contractor remodeling kitchens, bathrooms, lanai enclosures and summer kitchens in Wildwood and The Villages, Florida. Free, no-obligation estimates.",
  keywords: [
    "remodeling The Villages FL",
    "kitchen remodel Wildwood FL",
    "bathroom remodel The Villages",
    "lanai enclosure",
    "summer kitchen",
    "residential contractor Florida",
  ],
  openGraph: {
    type: "website",
    siteName: business.name,
    title: `${business.name} — ${business.tagline}`,
    description:
      "Kitchens, bathrooms, lanai enclosures and summer kitchens in Wildwood and The Villages, Florida.",
    url: siteUrl,
  },
  alternates: { canonical: "/" },
};

/** Structured data, so local search understands who and where this is. */
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: business.name,
  telephone: business.phone,
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${business.address.street}, ${business.address.unit}`,
    addressLocality: business.address.city,
    addressRegion: business.address.state,
    postalCode: business.address.zip,
    addressCountry: "US",
  },
  areaServed: ["Wildwood, FL", "The Villages, FL"],
  foundingDate: String(business.since),
  sameAs: [business.social.facebook, business.social.instagram],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${archivo.variable}`}>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <a
          href="#main"
          className="u-label sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:left-4 focus-visible:top-4 focus-visible:z-50 focus-visible:bg-ink focus-visible:px-4 focus-visible:py-3 focus-visible:text-ground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
