import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Roboto_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site/SiteHeader";
import { FooterBrand } from "@/components/site/FooterBrand";
import SiteShell from "@/components/SiteShell";
import { ModalProvider } from "@/context/ModalContext";
import ScrollRevealProvider from "@/components/ScrollRevealProvider";
import SmoothScroll from "@/components/SmoothScroll";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.rivantagreen.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rivanta Green | Sustainable Industrial Innovation",
    template: "%s | Rivanta Green",
  },
  description:
    "Rivanta Green is developing an integrated industrial ecosystem across precipitated silica, renewable energy solutions (EDSP/EOCM), sustainable aviation fuel (SAF), and agricultural residue valorisation in India.",
  keywords: [
    "Rivanta Green",
    "Rivanta Green Innovative Ventures Private Limited",
    "Indian Industrial Enterprise",
    "Sustainable Industrial Innovation",
    "Advanced Materials",
    "Precipitated Silica",
    "Silicon Materials",
    "EDSP EOCM",
    "Renewable Energy Solutions",
    "Renewable Gas India",
    "Sustainable Aviation Fuels",
    "SAF",
    "Biomass Valorisation",
    "Agricultural Residue Utilization",
    "Circular Industrial Materials",
    "Industrial Infrastructure India",
  ],
  authors: [{ name: "Rivanta Green Innovative Ventures Pvt. Ltd." }],
  creator: "Rivanta Green Innovative Ventures Pvt. Ltd.",
  publisher: "Rivanta Green Innovative Ventures Pvt. Ltd.",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Rivanta Green | Sustainable Industrial Innovation",
    description:
      "Rivanta Green is developing an integrated industrial ecosystem across precipitated silica, renewable energy solutions (EDSP/EOCM), sustainable aviation fuel (SAF), and agricultural residue valorisation in India.",
    url: siteUrl,
    siteName: "Rivanta Green",
    images: [
      {
        url: "/images/og-rivanta.jpg",
        width: 1200,
        height: 630,
        alt: "Rivanta Green Industrial Development Facility Concept",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rivanta Green | Sustainable Industrial Innovation",
    description:
      "Rivanta Green is developing an integrated industrial ecosystem across precipitated silica, renewable energy solutions (EDSP/EOCM), sustainable aviation fuel (SAF), and agricultural residue valorisation in India.",
    images: ["/images/og-rivanta.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-144x144.png", sizes: "144x144", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Corporation", "Organization"],
      "@id": `${siteUrl}/#organization`,
      name: "Rivanta Green Innovative Ventures Private Limited",
      legalName: "Rivanta Green Innovative Ventures Private Limited",
      alternateName: [
        "Rivanta Green",
        "Rivanta",
        "Rivanta Green Innovative Ventures",
      ],
      identifier: "U32900MP2026PTC087753",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo/logo-brand-lockup.svg`,
        caption: "Rivanta Green Innovative Ventures Private Limited",
      },
      image: `${siteUrl}/images/og-rivanta.jpg`,
      description:
        "Rivanta Green is developing an integrated industrial ecosystem across precipitated silica, renewable energy solutions (EDSP/EOCM), sustainable aviation fuel (SAF), and agricultural residue valorisation in India.",
      email: "info@rivantagreen.com",
      telephone: ["+91 755 427 0755", "+91 98930 13735"],
      foundingLocation: {
        "@type": "Place",
        name: "Bhopal, Madhya Pradesh, India",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "B-29, 3rd Floor, Kasturba Nagar, Next to Lake City Hospital, Chetak Bridge",
        addressLocality: "Bhopal",
        addressRegion: "Madhya Pradesh",
        postalCode: "462023",
        addressCountry: "IN",
      },
      location: [
        {
          "@type": "Place",
          name: "Corporate & Operations Office",
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "B-29, 3rd Floor, Kasturba Nagar, Next to Lake City Hospital, Chetak Bridge",
            addressLocality: "Bhopal",
            addressRegion: "Madhya Pradesh",
            postalCode: "462023",
            addressCountry: "IN",
          },
        },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "corporate communications",
          telephone: "+91 755 427 0755",
          email: "info@rivantagreen.com",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          telephone: "+91 98930 13735",
          email: "support@rivantagreen.com",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
      ],
      knowsAbout: [
        "Precipitated Silica",
        "Silicon Materials",
        "EDSP / EOCM (Renewable Energy Solutions)",
        "Sustainable Aviation Fuel (SAF)",
        "Biomass Valorisation",
        "Agricultural Residue Utilization",
        "Circular Industrial Materials",
        "Industrial Infrastructure",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Rivanta Green",
      alternateName: [
        "Rivanta Green Innovative Ventures",
        "Rivanta Green",
        "Rivanta",
      ],
      inLanguage: "en-IN",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${robotoMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="antialiased selection:bg-[#e06425]/20 selection:text-[#13271e]">
        <a
          href="#page-main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#e06425] focus:text-white focus:rounded-lg focus:shadow-lg focus:outline-none font-mono text-xs uppercase tracking-wider"
        >
          Skip to main content
        </a>
        <ModalProvider>
          <SmoothScroll>
            <ScrollRevealProvider>
              <SiteShell header={<SiteHeader isSubpage />} footer={<FooterBrand isSubpage />}>
                {children}
              </SiteShell>
            </ScrollRevealProvider>
          </SmoothScroll>
        </ModalProvider>
      </body>
    </html>
  );
}
