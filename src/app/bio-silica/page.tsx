import React from "react";
import BusinessPageTemplate, {
  type BusinessPageConfig,
} from "@/components/BusinessPageTemplate";

const BIO_SILICA_CONFIG: BusinessPageConfig = {
  hero: {
    title: "The Building Blocks of Technology:",
    highlightedText: "Precipitated Silica.",
    description:
      "Developing industrial-grade precipitated silica from agricultural rice husk for Indian manufacturing, alongside ongoing research into purified silicon materials.",
    imageSrc: "/images/bio-silica-lab.jpg",
    breadcrumbLabel: "Precipitated Silica",
    primaryCtaText: "Explore Applications",
    secondaryCtaText: "Product Enquiry",
    secondaryCtaHref: "/contact",
  },
  intro: {
    heading: "Precipitated silica from agricultural rice husk.",
    description:
      "Rice husk offers a dependable non-mineral source of amorphous silica. Rivanta is building commercial capability to supply consistent industrial precipitated silica for domestic tyre, rubber, coatings, and chemical manufacturers.",
    leftImage: {
      src: "/Golden Rice Husk Texture.png",
      alt: "Rice husk agricultural residue raw material",
    },
    rightImage: {
      src: "/White Powder in Glass Petri Dish.png",
      alt: "Precipitated silica white powder in glass petri dish",
      objectPositionClass: "object-[56%_52%]",
    },
    pillars: [
      {
        number: "01",
        title: "Agricultural Origin",
        description:
          "Sourced from regional rice milling networks rather than mineral mining, building a renewable domestic supply foundation.",
      },
      {
        number: "02",
        title: "Batch Consistency",
        description:
          "Targeted quality controls designed to maintain uniform particle characteristics, moisture balance, and formulation reliability.",
      },
      {
        number: "03",
        title: "Industrial Applications",
        description:
          "Suited as a reinforcing and functional material across tyre treads, technical rubber goods, industrial coatings, and specialty chemical products.",
      },
    ],
  },
  showcase: {
    heading: "Product Strengths & Supply",
    subheading:
      "Built around consistent material quality, non-mineral domestic sourcing, and reliable industrial supply across India.",
    ariaLabel: "Precipitated silica product strengths and supply",
    items: [
      {
        step: "01",
        title: "Non-Mineral Sourcing",
        summary: "Agricultural rice husk feedstock integrated with regional milling hubs.",
        detail:
          "Sourcing rice husk from established paddy-milling regions creates a steady domestic raw material base without reliance on mineral extraction or imported precursors.",
        image: "/Golden Rice Husk Texture.png",
        alt: "Rice husk agricultural raw material",
        meta: "Feedstock Advantage",
      },
      {
        step: "02",
        title: "Industrial Infrastructure",
        summary: "Planned facilities engineered around continuous closed-system handling.",
        detail:
          "Proposed industrial equipment layouts emphasize closed material handling, operational discipline, and clean utility management across future production.",
        image: "/images/bio-silica/process-recovery.jpg",
        alt: "Modern industrial processing facility concept",
        meta: "Plant Design",
      },
      {
        step: "03",
        title: "Quality Assurance",
        summary: "Planned batch testing frameworks for physical uniformity and stability.",
        detail:
          "Target quality protocols focus on moisture balance, physical consistency, and dispersion suitability ahead of commercial buyer qualification.",
        image: "/images/bio-silica/process-purification.jpg",
        alt: "Stainless steel quality and industrial processing columns",
        meta: "Material Standards",
      },
      {
        step: "04",
        title: "Amorphous White Silica",
        summary: "Clean precipitated silica profile suited for industrial compounding.",
        detail:
          "Targeted material properties aim to support rubber reinforcement, paint flatting, viscosity balance, and flow control across end uses.",
        image: "/White Powder in Glass Petri Dish.png",
        alt: "Purified white precipitated silica powder",
        meta: "Product Profile",
      },
      {
        step: "05",
        title: "Domestic Supply Focus",
        summary: "Developing domestic production to help lower import dependence in India.",
        detail:
          "Building local industrial supply capability aims to shorten delivery lead times for Indian tyre, rubber, coatings, and chemical buyers.",
        image: "/images/Silica Processing Tower at Sunset.png",
        alt: "Industrial silica facility and storage infrastructure concept",
        meta: "Supply & Logistics",
      },
    ],
  },
  applications: {
    heading: "Applications",
    description:
      "Potential industrial applications evaluated for precipitated silica across rubber compounding, coatings, and specialty manufacturing.",
    ctaLabel: "Product Enquiry",
    ctaHref: "/contact",
    cards: [
      {
        title: "Tyres & Rubber",
        description:
          "Evaluated as a reinforcing filler in passenger and commercial tyre treads and technical rubber components for durability and wear performance.",
        image: "/images/bio-silica/app-tyres-rubber.jpg",
        alt: "Automotive tyre tread rubber reinforced with precipitated silica",
        spanClass: "lg:col-span-7",
      },
      {
        title: "Coatings",
        description:
          "Suited as a matting and thickening additive in industrial coatings and architectural paints for viscosity control and finish consistency.",
        image: "/images/bio-silica/app-coatings.jpg",
        alt: "Smooth architectural coating applied with paint roller",
        spanClass: "lg:col-span-5",
      },
      {
        title: "Specialty Products",
        description:
          "Designed for free-flow, carrier, and viscosity control roles across industrial sealants, adhesives, and specialty mixes.",
        image: "/images/bio-silica/app-specialty-products.jpg",
        alt: "Specialty industrial sealant formulated with precipitated silica",
        spanClass: "lg:col-span-5",
      },
      {
        title: "Advanced Industrial Materials",
        description:
          "Targets heavy industrial rubber goods and construction additives, alongside ongoing evaluation of purified silicon pathways for solar and electronics.",
        image: "/images/bio-silica/app-advanced-materials.jpg",
        alt: "Vulcanised rubber and industrial composite materials",
        spanClass: "lg:col-span-7",
      },
    ],
  },
};

export default function BioSilicaPage() {
  return <BusinessPageTemplate config={BIO_SILICA_CONFIG} />;
}
