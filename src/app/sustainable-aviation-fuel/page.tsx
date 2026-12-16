import React from "react";
import BusinessPageTemplate, {
  type BusinessPageConfig,
} from "@/components/BusinessPageTemplate";

const SAF_CONFIG: BusinessPageConfig = {
  hero: {
    title: "Clean Fuels For Aviation:",
    highlightedText: "Sustainable Aviation Fuel.",
    description:
      "Evaluating drop-in Sustainable Aviation Fuel pathways built to match conventional jet fuel standards and serve India's commercial airlines.",
    imageSrc: "/images/saf/saf-airlines.jpg",
    breadcrumbLabel: "Sustainable Aviation Fuel",
    primaryCtaText: "Explore Applications",
    secondaryCtaText: "Partner Enquiry",
    secondaryCtaHref: "/contact",
  },
  intro: {
    heading: "Drop-in jet fuel for commercial aviation.",
    description:
      "Long-distance air travel cannot rely on batteries—it depends on high-energy liquid fuel compatible with existing aircraft engines and airport infrastructure. Rivanta Green is evaluating scalable pathways to supply Sustainable Aviation Fuel tailored for commercial flight operations.",
    leftImage: {
      src: "/images/golden-hour-saf-refinery.png",
      alt: "Sustainable Aviation Fuel production facility concept",
    },
    rightImage: {
      src: "/images/saf/saf-intro-fuel.jpg",
      alt: "Clear Sustainable Aviation Fuel laboratory sample flask",
      objectPositionClass: "object-center",
    },
    pillars: [
      {
        number: "01",
        title: "Drop-In Jet Parity",
        description:
          "Matched to conventional Jet A-1 density and combustion quality for direct use across current aircraft turbines, pipelines, and wing tanks.",
      },
      {
        number: "02",
        title: "Lifecycle Emissions",
        description:
          "Evaluated to deliver substantial lifecycle carbon reductions compared to conventional fossil aviation kerosene.",
      },
      {
        number: "03",
        title: "Aviation Certification",
        description:
          "Structured around international aviation fuel specifications, rigorous safety testing, and commercial blending standards.",
      },
    ],
  },
  showcase: {
    heading: "Sustainable Aviation Fuel Pathways",
    subheading:
      "Key technical, qualification, and distribution pillars guiding Rivanta's clean aviation fuel development.",
    ariaLabel: "Sustainable aviation fuel pillars",
    items: [
      {
        step: "01",
        title: "Jet A-1 Fuel Equivalence",
        summary: "Refined liquid fuel engineered to match conventional aviation kerosene.",
        detail:
          "Consistent energy density and clean combustion characteristics allow commercial airlines to use Sustainable Aviation Fuel with zero airframe or engine changes.",
        image: "/images/saf/saf-intro-fuel.jpg",
        alt: "Clear Sustainable Aviation Fuel sample flask on stainless steel lab bench",
        meta: "Drop-In Quality",
      },
      {
        step: "02",
        title: "Airport Depot Supply",
        summary: "Built to integrate smoothly with bulk fuel terminals and blending skids.",
        detail:
          "Planned fuel output aligns with regulated aviation tank farms, metered blending systems, and scheduled commercial airport uplift networks.",
        image: "/images/saf/saf-terminal.jpg",
        alt: "Aviation fuel tank farm and metered blending pipelines",
        meta: "Terminal Logistics",
      },
      {
        step: "03",
        title: "Fuel Testing & Certification",
        summary: "Every batch requires independent safety approval prior to blending.",
        detail:
          "Before entering commercial aviation tanks, accredited laboratories must verify batch purity and full compliance with international flight standards.",
        image: "/images/saf/saf-testing.jpg",
        alt: "Aviation fuel quality testing laboratory",
        meta: "Flight Safety",
      },
      {
        step: "04",
        title: "Technology Partnerships",
        summary: "Assessing proven synthetic kerosene systems with global licensors.",
        detail:
          "Rivanta is evaluating commercial economics and plant design alongside qualified international aviation-fuel technology providers.",
        image: "/images/saf/saf-facility.jpg",
        alt: "Clean aviation fuel distillation and processing facility",
        meta: "Feasibility Stage",
      },
      {
        step: "05",
        title: "Airline Decarbonization",
        summary: "Supporting India's commercial airlines toward future SAF mandates.",
        detail:
          "Long-term development aligns directly with airline off-take requirements, domestic fuel security, and global aviation climate frameworks.",
        image: "/images/rivanta/company/gallery/05-future-fuels.jpg",
        alt: "Commercial passenger aircraft wing above sunlit clouds",
        meta: "Clean Flight",
      },
    ],
  },
  applications: {
    heading: "Applications",
    description:
      "Built around commercial aircraft performance, existing airport fueling networks, and India's long-term clean aviation goals.",
    ctaLabel: "Partner Enquiry",
    ctaHref: "/contact",
    cards: [
      {
        title: "Commercial Passenger Flights",
        description:
          "Drop-in Sustainable Aviation Fuel tailored for existing passenger jet fleets to reduce lifecycle emissions without airframe changes.",
        image: "/images/rivanta/company/gallery/05-future-fuels.jpg",
        alt: "Commercial aircraft wing above clouds during flight",
        spanClass: "lg:col-span-7",
      },
      {
        title: "Airport Fueling Systems",
        description:
          "Compatible with conventional Jet A-1 airport storage tanks, metered blending terminals, and apron refuelling lines.",
        image: "/images/saf/saf-terminal.jpg",
        alt: "Clean aviation fuel storage tanks and pipeline manifolds",
        spanClass: "lg:col-span-5",
      },
      {
        title: "Fuel Testing & Safety Approval",
        description:
          "Tested in certified labs so every batch passes strict aviation safety checks before entering an aircraft.",
        image: "/images/saf/saf-testing.jpg",
        alt: "Aviation fuel laboratory analysis and certification testing",
        spanClass: "lg:col-span-5",
      },
      {
        title: "Domestic Aviation Supply",
        description:
          "Exploring local Indian production capacity to support commercial airlines as national clean-fuel targets grow.",
        image: "/images/saf-refining-hydrotreater.jpg",
        alt: "Sustainable aviation fuel hydroprocessing infrastructure",
        spanClass: "lg:col-span-7",
      },
    ],
  },
};

export default function SustainableAviationFuelPage() {
  return <BusinessPageTemplate config={SAF_CONFIG} />;
}
