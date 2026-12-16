import React from "react";
import BusinessPageTemplate, {
  type BusinessPageConfig,
} from "@/components/BusinessPageTemplate";

const SAF_CONFIG: BusinessPageConfig = {
  hero: {
    title: "Exploring The Future Of",
    highlightedText: "Aviation Fuels.",
    description:
      "Evaluating commercial drop-in sustainable aviation fuel routes built on non-food agricultural biomass and qualified technology partnerships.",
    imageSrc: "/images/saf/saf-facility.jpg",
    breadcrumbLabel: "Sustainable Aviation Fuels",
    primaryCtaText: "Explore Focus Areas",
    secondaryCtaText: "Technical Enquiry",
    secondaryCtaHref: "/contact",
  },
  intro: {
    heading: "Drop-in aviation fuel built on agricultural biomass.",
    description:
      "Long-haul commercial aviation requires high-energy liquid fuel compatible with current jet engines and airport fuel networks. Rivanta Green is conducting feasibility studies to produce aviation fuel from non-food crop residues without displacing edible crops.",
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
        title: "Feedstock Economics",
        description:
          "Assessing regional volume, harvest logistics, and pricing across surplus paddy straw and non-food agricultural residues.",
      },
      {
        number: "02",
        title: "Drop-In Jet Parity",
        description:
          "Targeting full physical compatibility with conventional Jet A-1 across aircraft fuel tanks, airport hydrants, and storage depots.",
      },
      {
        number: "03",
        title: "Regulatory Readiness",
        description:
          "Structuring technical feasibility around international aviation certification, blend limits, and lifecycle carbon accounting.",
      },
    ],
  },
  showcase: {
    heading: "Strategic Pillars & Feasibility",
    subheading:
      "Key engineering, supply-chain, and qualification milestones guiding Rivanta's sustainable aviation fuel feasibility work.",
    ariaLabel: "Sustainable aviation fuel strategic pillars",
    items: [
      {
        step: "01",
        title: "Rural Biomass Supply",
        summary: "Organized crop-residue collection across major agricultural belts.",
        detail:
          "Consistent fuel output starts with dependable rural aggregation, baling, and covered storage of surplus post-harvest agricultural straw.",
        image: "/images/saf/saf-intro-biomass.jpg",
        alt: "Stacked golden crop residue straw bales in rural field",
        meta: "Supply Security",
      },
      {
        step: "02",
        title: "Synthetic Kerosene Profile",
        summary: "Clean hydrocarbon fuel suited for direct commercial blending.",
        detail:
          "Alternative jet fuels must match petroleum kerosene in energy density and combustion behaviour so commercial aircraft require zero engine modification.",
        image: "/images/saf/saf-intro-fuel.jpg",
        alt: "Analytical fuel sample flask on stainless lab bench",
        meta: "Fuel Chemistry",
      },
      {
        step: "03",
        title: "Blend Qualification & QA",
        summary: "Independent fuel specification testing required prior to acceptance.",
        detail:
          "Produced batches must clear multi-stage laboratory inspection, hydrocarbon verification, and trace-impurity checks before airline off-take.",
        image: "/images/saf/saf-testing.jpg",
        alt: "Aviation fuel quality characterization laboratory",
        meta: "Laboratory Testing",
      },
      {
        step: "04",
        title: "Licensor Engineering",
        summary: "Working with established aviation-fuel technology licensors.",
        detail:
          "Rivanta is evaluating proven conversion configurations alongside global process licensors before advancing toward detailed facility engineering.",
        image: "/images/saf/saf-facility.jpg",
        alt: "Stainless steel clean-fuel columns at golden hour",
        meta: "Technology Partners",
      },
      {
        step: "05",
        title: "Airport Terminal Integration",
        summary: "Prepared for regulated aviation tank farms and pipeline transfer.",
        detail:
          "Plant output logistics are planned around standard airport fuel depot storage, metered blending skids, and scheduled airline uplift corridors.",
        image: "/images/saf/saf-terminal.jpg",
        alt: "Aviation fuel storage tanks and metered pipeline manifolds",
        meta: "Distribution Logistics",
      },
    ],
  },
  applications: {
    heading: "Focus Areas",
    description:
      "Engaging commercial airlines, fuel distributors, testing laboratories, and regional farming networks ahead of India's blending mandates.",
    ctaLabel: "Technical Enquiry",
    ctaHref: "/contact",
    cards: [
      {
        title: "Commercial Airlines",
        description:
          "Airlines need certified drop-in blends that meet fleet safety requirements and cut net lifecycle aviation emissions.",
        image: "/images/saf/saf-airlines.jpg",
        alt: "Commercial jetliner wing above illuminated cloud layer",
        spanClass: "lg:col-span-7",
      },
      {
        title: "Aviation Fuel Terminals",
        description:
          "Airport storage operators require consistent blend specifications for safe custody transfer, hydrant distribution, and refuelling.",
        image: "/images/saf/saf-terminal.jpg",
        alt: "Clean aviation fuel storage depot and pipeline manifold",
        spanClass: "lg:col-span-5",
      },
      {
        title: "Quality & Testing Laboratories",
        description:
          "Commercial approval depends on accredited batch inspection and ongoing verification against international jet fuel standards.",
        image: "/images/saf/saf-testing.jpg",
        alt: "Aviation fuel quality testing laboratory",
        spanClass: "lg:col-span-5",
      },
      {
        title: "Agricultural Residue Aggregators",
        description:
          "Long-term sourcing contracts give farmers and rural FPOs a reliable industrial buyer for surplus crop straw.",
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
