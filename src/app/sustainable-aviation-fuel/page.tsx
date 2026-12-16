import React from "react";
import BusinessPageTemplate, {
  type BusinessPageConfig,
} from "@/components/BusinessPageTemplate";

const SAF_CONFIG: BusinessPageConfig = {
  hero: {
    title: "Clean Fuels For Aviation:",
    highlightedText: "Sustainable Aviation Fuel.",
    description:
      "Exploring Sustainable Aviation Fuel pathways and industry collaborations for India's future aviation fuel requirements.",
    imageSrc: "/images/saf/saf-airlines.jpg",
    breadcrumbLabel: "Sustainable Aviation Fuel",
    primaryCtaText: "Explore Focus Areas",
    secondaryCtaText: "Partner Enquiry",
    secondaryCtaHref: "/contact",
  },
  intro: {
    heading: "Evaluating future fuels for commercial aviation.",
    description:
      "Commercial aviation relies on high-energy liquid fuels suited to existing aircraft and airport fueling systems. Rivanta Green is studying sustainable aviation fuel pathways as a long-term opportunity for India's domestic energy sector.",
    leftImage: {
      src: "/images/golden-hour-saf-refinery.png",
      alt: "Sustainable Aviation Fuel concept facility",
    },
    rightImage: {
      src: "/images/saf/saf-intro-fuel.jpg",
      alt: "Synthetic liquid aviation fuel sample flask",
      objectPositionClass: "object-center",
    },
    pillars: [
      {
        number: "01",
        title: "Domestic Opportunity",
        description:
          "Exploring how Indian industrial infrastructure can participate in the long-term demand for alternative aviation fuels.",
      },
      {
        number: "02",
        title: "Infrastructure Focus",
        description:
          "Evaluating fuel options aligned with conventional airport storage, pipeline delivery, and aircraft fueling logistics.",
      },
      {
        number: "03",
        title: "Partner Evaluation",
        description:
          "Reviewing technical feasibility and project structures alongside engineering firms and aviation industry stakeholders.",
      },
    ],
  },
  showcase: {
    heading: "Sustainable Aviation Fuel Exploration",
    subheading:
      "Key technical, infrastructure, and commercial evaluations guiding Rivanta's long-term interest in aviation fuels.",
    ariaLabel: "Sustainable aviation fuel exploration pillars",
    items: [
      {
        step: "01",
        title: "Liquid Aviation Fuels",
        summary: "Exploring alternative liquid fuel options intended for aviation blending.",
        detail:
          "Studying development pathways for sustainable liquid jet fuels designed around existing aviation fueling requirements.",
        image: "/images/saf/saf-intro-fuel.jpg",
        alt: "Liquid aviation fuel sample flask",
        meta: "Fuel Exploration",
      },
      {
        step: "02",
        title: "Airport Depot Logistics",
        summary: "Assessing compatibility with commercial fuel terminals and storage.",
        detail:
          "Evaluating how future aviation fuel volumes could integrate with regulated airport tank farms and distribution corridors.",
        image: "/images/saf/saf-terminal.jpg",
        alt: "Aviation fuel tank farm and distribution pipelines",
        meta: "Terminal Planning",
      },
      {
        step: "03",
        title: "Facility Engineering",
        summary: "Reviewing plant feasibility, process economics, and site utilities.",
        detail:
          "Conducting early-stage technical and commercial studies before selecting specific process technologies or committing project capital.",
        image: "/images/saf/saf-facility.jpg",
        alt: "Clean fuel processing facility concept",
        meta: "Feasibility Study",
      },
      {
        step: "04",
        title: "Technology Collaboration",
        summary: "Evaluating proven process frameworks with engineering licensors.",
        detail:
          "Initiating technical dialogue with established international technology providers to understand viable plant configurations.",
        image: "/images/saf-refining-hydrotreater.jpg",
        alt: "Renewable fuel hydroprocessing infrastructure",
        meta: "Industry Dialogue",
      },
      {
        step: "05",
        title: "Aviation Sector Alignment",
        summary: "Following India's evolving commercial aviation fuel landscape.",
        detail:
          "Tracking domestic fleet demand and off-take expectations to shape Rivanta Green's long-term clean aviation roadmap.",
        image: "/images/rivanta/company/gallery/05-future-fuels.jpg",
        alt: "Commercial passenger aircraft wing above sunlit clouds",
        meta: "Long-Term Vision",
      },
    ],
  },
  applications: {
    heading: "Focus Areas",
    description:
      "Reviewing aviation demand, infrastructure compatibility, and long-term feasibility across India's clean fuels landscape.",
    ctaLabel: "Partner Enquiry",
    ctaHref: "/contact",
    cards: [
      {
        title: "Commercial Aviation Fleets",
        description:
          "Exploring long-term alternative jet fuel options intended for passenger and cargo airline operations.",
        image: "/images/rivanta/company/gallery/05-future-fuels.jpg",
        alt: "Commercial aircraft wing above clouds during flight",
        spanClass: "lg:col-span-7",
      },
      {
        title: "Airport Fuel Terminals",
        description:
          "Studying integration pathways with commercial airport fuel depots, storage tanks, and fueling lines.",
        image: "/images/saf/saf-terminal.jpg",
        alt: "Clean aviation fuel storage tanks and pipeline manifolds",
        spanClass: "lg:col-span-5",
      },
      {
        title: "Industrial Plant Feasibility",
        description:
          "Assessing engineering selection, capital planning, and utility integration for future clean aviation fuel projects.",
        image: "/images/saf/saf-facility.jpg",
        alt: "Clean aviation fuel facility infrastructure",
        spanClass: "lg:col-span-5",
      },
      {
        title: "Domestic Energy Diversification",
        description:
          "Evaluating potential domestic aviation fuel manufacturing opportunities aligned with India's future energy needs.",
        image: "/images/saf-refining-hydrotreater.jpg",
        alt: "Renewable aviation fuel infrastructure concept",
        spanClass: "lg:col-span-7",
      },
    ],
  },
};

export default function SustainableAviationFuelPage() {
  return <BusinessPageTemplate config={SAF_CONFIG} />;
}
