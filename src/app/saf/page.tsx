import React from "react";
import BusinessPageTemplate, {
  type BusinessPageConfig,
} from "@/components/BusinessPageTemplate";

const SAF_CONFIG: BusinessPageConfig = {
  hero: {
    title: "Exploring The Future Of",
    highlightedText: "Aviation Fuels.",
    description:
      "Evaluating drop-in sustainable aviation fuel opportunities anchored in non-food agricultural biomass, analytical fuel validation, and strategic industry partnerships.",
    imageSrc: "/images/saf/saf-facility.jpg",
    breadcrumbLabel: "Sustainable Aviation Fuels",
    primaryCtaText: "Explore Focus Areas",
    secondaryCtaText: "Technical Enquiry",
    secondaryCtaHref: "/contact",
  },
  intro: {
    heading: "Cleaner aviation fuel built on agricultural biomass.",
    description:
      "Commercial aviation relies on high-energy liquid fuels compatible with existing turbine aircraft and airport fueling systems. Rivanta Green is evaluating non-food agricultural residue pathways to participate responsibly in India's clean aviation fuel transition.",
    leftImage: {
      src: "/images/saf/saf-intro-biomass.jpg",
      alt: "Baled golden agricultural straw across harvested Indian farmland",
    },
    rightImage: {
      src: "/images/saf/saf-intro-fuel.jpg",
      alt: "Clear synthetic aviation kerosene fuel sample flask in laboratory",
      objectPositionClass: "object-center",
    },
    pillars: [
      {
        number: "01",
        title: "Non-Food Feedstock",
        description:
          "Sourcing plans center strictly on post-harvest agricultural straw and non-food crop residues so aviation fuels never compete with farmland food crops.",
      },
      {
        number: "02",
        title: "Drop-In Compatibility",
        description:
          "Targeting full physical and combustion parity with conventional jet kerosene across current aircraft fleets, hydrant lines, and airport storage.",
      },
      {
        number: "03",
        title: "Standards Readiness",
        description:
          "Feasibility work prioritizes analytical characterization, blending evaluation, and strict alignment with international aviation fuel standards.",
      },
    ],
  },
  showcase: {
    heading: "Strategic Pillars & Feasibility",
    subheading:
      "Structured around non-food biomass security, rigorous analytical qualification, and airport-ready fuel distribution.",
    ariaLabel: "Sustainable aviation fuel strategic pillars",
    items: [
      {
        step: "01",
        title: "Non-Food Crop Residues",
        summary: "Regional agricultural straw bales aggregated without competing with food crops.",
        detail:
          "Reliable rural aggregation of post-harvest straw and crop residues builds the domestic feedstock base needed ahead of industrial fuel development.",
        image: "/images/saf/saf-intro-biomass.jpg",
        alt: "Stacked golden crop residue straw bales in rural field",
        meta: "Feedstock Base",
      },
      {
        step: "02",
        title: "Drop-In Aviation Quality",
        summary: "Refined liquid fuel characteristics calibrated for modern jet engines.",
        detail:
          "Targeting clean, high-energy synthetic aviation kerosene suited for direct blending within established jet fuel specifications and aircraft hardware.",
        image: "/images/saf/saf-intro-fuel.jpg",
        alt: "Analytical fuel sample flask on stainless lab bench",
        meta: "Fuel Performance",
      },
      {
        step: "03",
        title: "Analytical Qualification",
        summary: "Strict laboratory validation against international aviation benchmarks.",
        detail:
          "Candidate blends require thorough testing for thermal stability, cold-flow performance, and purity prior to regulatory approval or supply.",
        image: "/images/saf/saf-testing.jpg",
        alt: "Aviation fuel quality characterization laboratory",
        meta: "Standards & QA",
      },
      {
        step: "04",
        title: "Clean-Fuel Infrastructure",
        summary: "Evaluating bankable engineering routes with qualified technology partners.",
        detail:
          "Rivanta is conducting structured technical and commercial evaluations with established aviation-fuel licensors before committing facility capital.",
        image: "/images/saf/saf-facility.jpg",
        alt: "Stainless steel clean-fuel columns at golden hour",
        meta: "Feasibility Review",
      },
      {
        step: "05",
        title: "Airport Depot Readiness",
        summary: "Designed to integrate cleanly with bulk storage and metered blending systems.",
        detail:
          "Future supply planning aligns with regulated aviation tank farms, pipeline custody transfer, and India's indicative airline blending targets.",
        image: "/images/saf/saf-terminal.jpg",
        alt: "Aviation fuel storage tanks and metered pipeline manifolds",
        meta: "Blending Logistics",
      },
    ],
  },
  applications: {
    heading: "Focus Areas",
    description:
      "Evaluating commercial viability, analytical standards, and regional biomass logistics for India's sustainable aviation ecosystem.",
    ctaLabel: "Technical Enquiry",
    ctaHref: "/contact",
    cards: [
      {
        title: "Commercial Airline Fleets",
        description:
          "Evaluating sustainable aviation fuel routes compatible with commercial passenger aircraft operations and long-term blending programs.",
        image: "/images/saf/saf-airlines.jpg",
        alt: "Commercial jetliner wing above illuminated cloud layer",
        spanClass: "lg:col-span-7",
      },
      {
        title: "Fuel Terminals & Blending",
        description:
          "Aligning future output specifications with regulated tank farms, pipeline transfer skids, and airport depot operations.",
        image: "/images/saf/saf-terminal.jpg",
        alt: "Clean aviation fuel storage depot and pipeline manifold",
        spanClass: "lg:col-span-5",
      },
      {
        title: "Laboratory & Spec Verification",
        description:
          "Prioritizing analytical fuel testing, batch quality controls, and international aviation standard qualification.",
        image: "/images/saf/saf-testing.jpg",
        alt: "Aviation fuel quality testing laboratory",
        spanClass: "lg:col-span-5",
      },
      {
        title: "Agricultural Biomass Chains",
        description:
          "Connecting organized rural straw collection directly to long-term domestic clean aviation fuel development.",
        image: "/images/saf/saf-intro-biomass.jpg",
        alt: "Stacked post-harvest agricultural straw bales",
        spanClass: "lg:col-span-7",
      },
    ],
  },
};

export default function SafPage() {
  return <BusinessPageTemplate config={SAF_CONFIG} />;
}
