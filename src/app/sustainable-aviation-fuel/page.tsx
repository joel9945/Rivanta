import React from "react";
import BusinessPageTemplate, {
  type BusinessPageConfig,
} from "@/components/BusinessPageTemplate";

const SAF_CONFIG: BusinessPageConfig = {
  hero: {
    title: "Clean Fuels For Aviation:",
    highlightedText: "Sustainable Aviation Fuel.",
    description:
      "Assessing non-food biomass pathways to produce drop-in Sustainable Aviation Fuel for India's commercial airlines and aviation fuel networks.",
    imageSrc: "/images/saf/saf-facility.jpg",
    breadcrumbLabel: "Sustainable Aviation Fuel",
    primaryCtaText: "Explore Opportunities",
    secondaryCtaText: "Partner Enquiry",
    secondaryCtaHref: "/contact",
  },
  intro: {
    heading: "Cleaner jet fuel for commercial aviation.",
    description:
      "Long-distance air travel cannot rely on batteries—it needs high-energy liquid fuel that works reliably in existing jet engines. Rivanta Green is evaluating how India's non-food crop residues can be converted into Sustainable Aviation Fuel without displacing edible crops.",
    leftImage: {
      src: "/images/saf/saf-intro-biomass.jpg",
      alt: "Baled golden agricultural straw across harvested Indian farmland",
    },
    rightImage: {
      src: "/images/saf/saf-intro-fuel.jpg",
      alt: "Clear synthetic aviation fuel sample flask in laboratory",
      objectPositionClass: "object-center",
    },
    pillars: [
      {
        number: "01",
        title: "Non-Food Feedstock",
        description:
          "Mapping reliable supplies of surplus agricultural straw across regional farming belts to support year-round fuel production.",
      },
      {
        number: "02",
        title: "Drop-In Jet Fuel",
        description:
          "Engineered to blend directly with conventional Jet A-1 so airlines use existing aircraft, airport hydrants, and fuel depots.",
      },
      {
        number: "03",
        title: "International Standards",
        description:
          "Structuring feasibility planning around global aviation fuel safety testing, blend certification, and carbon verification.",
      },
    ],
  },
  showcase: {
    heading: "Sustainable Aviation Fuel Pathways",
    subheading:
      "Five core pillars guiding our technical, sourcing, and commercial feasibility work for clean aviation fuels.",
    ariaLabel: "Sustainable aviation fuel pillars",
    items: [
      {
        step: "01",
        title: "Low-Carbon Biomass",
        summary: "Surplus farm residues collected without competing with food crops.",
        detail:
          "Unlike food-based oils or grains, post-harvest straw gives Sustainable Aviation Fuel a clean, low-carbon raw material while helping reduce open-field crop burning.",
        image: "/images/saf/saf-intro-biomass.jpg",
        alt: "Stacked golden crop residue straw bales in rural field",
        meta: "Carbon Eligibility",
      },
      {
        step: "02",
        title: "Jet A-1 Fuel Parity",
        summary: "Refined liquid fuel built to match conventional aviation kerosene.",
        detail:
          "Matching standard jet fuel in energy content and cold-weather performance allows commercial aircraft to fly normal routes with zero engine changes.",
        image: "/images/saf/saf-intro-fuel.jpg",
        alt: "Analytical fuel sample flask on stainless lab bench",
        meta: "Aircraft Ready",
      },
      {
        step: "03",
        title: "Fuel Testing & Certification",
        summary: "Every batch must pass independent aviation safety approval before blending.",
        detail:
          "Before any sustainable aviation fuel enters airport tanks, accredited laboratories must verify batch purity and compliance with international flight standards.",
        image: "/images/saf/saf-testing.jpg",
        alt: "Aviation fuel quality testing laboratory",
        meta: "Safety Assurance",
      },
      {
        step: "04",
        title: "Technology Partnerships",
        summary: "Assessing proven conversion designs with global process licensors.",
        detail:
          "Rivanta is evaluating commercial viability and plant engineering alongside established aviation-fuel technology providers ahead of project execution.",
        image: "/images/saf/saf-facility.jpg",
        alt: "Stainless steel clean-fuel facility columns",
        meta: "Feasibility Stage",
      },
      {
        step: "05",
        title: "Airport Depot Supply",
        summary: "Planned for direct integration with national storage and blending depots.",
        detail:
          "Distribution formats are aligned with airport fuel farms and metered blending terminals supporting India's domestic aviation blending targets.",
        image: "/images/saf/saf-terminal.jpg",
        alt: "Aviation fuel storage tanks and pipeline manifolds",
        meta: "Fuel Logistics",
      },
    ],
  },
  applications: {
    heading: "Focus Areas",
    description:
      "Building practical partnerships across commercial airlines, fuel distributors, testing laboratories, and regional farming networks.",
    ctaLabel: "Partner Enquiry",
    ctaHref: "/contact",
    cards: [
      {
        title: "Commercial Passenger & Cargo Fleets",
        description:
          "Helping airlines reduce lifecycle flight emissions using certified drop-in fuel blends suitable for existing jet aircraft.",
        image: "/images/saf/saf-airlines.jpg",
        alt: "Commercial jetliner wing above illuminated cloud layer",
        spanClass: "lg:col-span-7",
      },
      {
        title: "Fuel Terminals & Blending Depots",
        description:
          "Working alongside fuel distributors and airport storage operators to deliver ready-to-blend sustainable jet fuel reliably.",
        image: "/images/saf/saf-terminal.jpg",
        alt: "Clean aviation fuel storage depot and pipeline manifold",
        spanClass: "lg:col-span-5",
      },
      {
        title: "Accredited Quality Verification",
        description:
          "Prioritizing strict laboratory inspection and regulatory qualification across every stage of fuel readiness.",
        image: "/images/saf/saf-testing.jpg",
        alt: "Aviation fuel quality testing laboratory",
        spanClass: "lg:col-span-5",
      },
      {
        title: "Rural Biomass Supply Partners",
        description:
          "Connecting farmers and collection networks directly with clean aviation fuel manufacturing across regional grain belts.",
        image: "/images/saf/saf-intro-biomass.jpg",
        alt: "Stacked post-harvest agricultural straw bales",
        spanClass: "lg:col-span-7",
      },
    ],
  },
};

export default function SustainableAviationFuelPage() {
  return <BusinessPageTemplate config={SAF_CONFIG} />;
}
