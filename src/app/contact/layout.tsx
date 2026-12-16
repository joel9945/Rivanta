import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Corporate Desk — Industrial Inquiries & Commercial Partnerships",
  description:
    "Connect with Rivanta Green for strategic partnerships, technology collaboration, feedstock sourcing and prospective commercial opportunities.",
  alternates: {
    canonical: "https://www.rivantagreen.com/contact",
  },
  openGraph: {
    title: "Contact Corporate Desk | Rivanta Green",
    description:
      "Connect with Rivanta Green for strategic partnerships, technology collaboration, feedstock sourcing and prospective commercial opportunities.",
    url: "https://www.rivantagreen.com/contact",
    images: [
      {
        url: "/images/og-rivanta.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Rivanta Green Corporate Desk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Corporate Desk | Rivanta Green",
    description:
      "Connect with Rivanta Green for strategic partnerships, technology collaboration, feedstock sourcing and prospective commercial opportunities.",
    images: ["/images/og-rivanta.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://www.rivantagreen.com/contact#webpage",
      url: "https://www.rivantagreen.com/contact",
      name: "Contact Corporate Desk — Industrial Inquiries & Commercial Partnerships",
      description:
        "Connect with Rivanta Green for industrial partnerships, feedstock aggregation, commercial off-take discussions, and corporate inquiries.",
      isPartOf: {
        "@id": "https://www.rivantagreen.com/#website",
      },
      about: {
        "@id": "https://www.rivantagreen.com/#organization",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.rivantagreen.com/contact#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "How can industrial buyers engage regarding Precipitated Silica?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Industrial procurement and technical teams in tyres, rubber compounding, and coatings can select 'Precipitated Silica' in the inquiry desk to initiate formal discussions around prospective supply requirements and material evaluation.",
          },
        },
        {
          "@type": "Question",
          name: "What partnership discussions apply to EDSP / EOCM renewable gas?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Rivanta welcomes exploratory dialogue with clean mobility operators, gas distribution entities, and industrial fuel users regarding prospective long-term off-take as project planning progresses.",
          },
        },
        {
          "@type": "Question",
          name: "How can technology providers engage on Sustainable Aviation Fuel?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Engineering licensors, refining groups, and aviation stakeholders can select 'Sustainable Aviation Fuel' above to initiate strategic and technical feasibility discussions.",
          },
        },
        {
          "@type": "Question",
          name: "How do regional paddy millers and Farmer Producer Organizations (FPOs) connect?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Regional paddy mills, rural aggregators, and FPOs interested in structured crop-residue sourcing may select 'Feedstock Sourcing & Logistics' or write directly to support@rivantagreen.com.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.rivantagreen.com/contact#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.rivantagreen.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact Us",
          item: "https://www.rivantagreen.com/contact",
        },
      ],
    },
  ],
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}

