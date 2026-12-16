import React from "react";
import BusinessPageTemplate, {
  type BusinessPageConfig,
} from "@/components/BusinessPageTemplate";

const EDSP_CONFIG: BusinessPageConfig = {
  hero: {
    title: "Energy That Begins With Nature:",
    highlightedText: "EDSP / EOCM.",
    description:
      "Developing proposed domestic renewable gas and organic nutrient pathways from agricultural residues through Rivanta's EDSP / EOCM platform.",
    imageSrc: "/images/edsp-eocm/edsp-hero.jpg",
    breadcrumbLabel: "EDSP / EOCM",
    primaryCtaText: "Explore Applications",
    secondaryCtaText: "Product Enquiry",
    secondaryCtaHref: "/contact",
  },
  intro: {
    heading: "Clean gaseous fuel and soil value from farm residues.",
    description:
      "Seasonal agricultural residues hold potential as a domestic clean-energy resource. Through Rivanta's planned EDSP / EOCM program, organized rural crop biomass is evaluated for conversion into pressurized, methane-rich renewable gas and organic soil inputs.",
    leftImage: {
      src: "/images/farm-land.jpg",
      alt: "Indian farmland supporting seasonal crop residue sourcing",
    },
    rightImage: {
      src: "/images/edsp-eocm/edsp-intro-gas.jpg",
      alt: "High-pressure stainless steel renewable gas manifold concept",
      objectPositionClass: "object-center",
    },
    pillars: [
      {
        number: "01",
        title: "Regional Sourcing",
        description:
          "Evaluating organized agricultural residue collection to create reliable feedstock streams alongside regional farming communities.",
      },
      {
        number: "02",
        title: "Renewable Gas Concept",
        description:
          "Designed to yield purified, methane-rich gaseous fuel intended as a domestic alternative to fossil gas in transport and factory heat.",
      },
      {
        number: "03",
        title: "Circular Soil Value",
        description:
          "Evaluating organic digestate recovery to help restore soil organic carbon and support healthier agricultural land across sourcing belts.",
      },
    ],
  },
  showcase: {
    heading: "Platform Direction & Potential",
    subheading:
      "Key technical, sourcing, and infrastructure concepts shaping Rivanta's planned renewable gas development.",
    ariaLabel: "EDSP and EOCM platform direction",
    items: [
      {
        step: "01",
        title: "Integrated Campus Concept",
        summary: "Planned facilities pairing enclosed digesters with gas upgrading skids.",
        detail:
          "Proposed campus architecture integrates enclosed digestion systems, upgrading units, and utility recovery inside a coordinated industrial layout.",
        image: "/images/edsp-eocm/edsp-hero.jpg",
        alt: "Concept illustration of renewable gas domes and upgrading plant",
        meta: "Campus Planning",
      },
      {
        step: "02",
        title: "Enclosed Plant Systems",
        summary: "Closed-vessel configurations evaluated for steady industrial operation.",
        detail:
          "Engineering evaluations focus on enclosed piping networks and membrane upgrading modules to manage gas purity and utility balance.",
        image: "/images/edsp-eocm/edsp-plant-system.jpg",
        alt: "Concept illustration of anaerobic digesters and gas upgrading skid",
        meta: "Plant Engineering",
      },
      {
        step: "03",
        title: "Target Fuel Standards",
        summary: "Intended to match natural-gas-equivalent methane purity for commercial use.",
        detail:
          "Planned compression and metering systems target dry, clean gaseous fuel parameters suited for industrial thermal and fleet applications.",
        image: "/images/edsp-eocm/edsp-intro-gas.jpg",
        alt: "High-pressure stainless gas valves and pressure gauges",
        meta: "Target Quality",
      },
      {
        step: "04",
        title: "Industrial Heat Potential",
        summary: "Evaluating domestic gaseous energy options for factory steam and thermal headers.",
        detail:
          "Planned off-take models assess how regional manufacturers can transition boilers, kilns, and process heaters toward local renewable gas.",
        image: "/images/edsp-eocm/edsp-thermal.jpg",
        alt: "Industrial factory boiler and gas manifold hall concept",
        meta: "Thermal Off-Take",
      },
      {
        step: "05",
        title: "Clean Fleet Fueling",
        summary: "Long-term pathway supporting commercial transit and cargo fleets.",
        detail:
          "Compressed renewable gas is evaluated as an alternative domestic fuel option for compatible city buses and regional logistics vehicles.",
        image: "/images/edsp-eocm/edsp-mobility.jpg",
        alt: "Commercial bus refueling at clean-gas canopy concept",
        meta: "Mobility Pathway",
      },
    ],
  },
  applications: {
    heading: "Applications",
    description:
      "Intended end-use sectors evaluated for domestic renewable gas and organic co-products as facility development progresses.",
    ctaLabel: "Product Enquiry",
    ctaHref: "/contact",
    cards: [
      {
        title: "Clean Mobility & Fleets",
        description:
          "Evaluating compressed renewable gas off-take for commercial buses, regional hauliers, and clean-fuel dispensing networks.",
        image: "/images/edsp-eocm/edsp-mobility.jpg",
        alt: "Commercial passenger bus refueling at compressed gas station concept",
        spanClass: "lg:col-span-7",
      },
      {
        title: "Industrial Thermal Systems",
        description:
          "Potential domestic gaseous fuel option designed for factory boilers, steam manifolds, and manufacturing process heaters.",
        image: "/images/edsp-eocm/edsp-thermal.jpg",
        alt: "Industrial boiler hall with insulated stainless gas manifolds",
        spanClass: "lg:col-span-5",
      },
      {
        title: "Gas Grid & Cascade Supply",
        description:
          "Studying compatibility with regional city gas distribution networks and high-pressure cascade off-take logistics.",
        image: "/images/edsp-eocm/edsp-plant-system.jpg",
        alt: "Digester domes and stainless gas upgrading module concept",
        spanClass: "lg:col-span-5",
      },
      {
        title: "Organic Soil Amendments",
        description:
          "Evaluating nutrient-rich organic co-products alongside organized rural straw sourcing to support agricultural soil health.",
        image: "/images/edsp-organic-fertilizer-processing.jpg",
        alt: "Organic fertilizer and agricultural residue value stream",
        spanClass: "lg:col-span-7",
      },
    ],
  },
};

export default function EdspEocmPage() {
  return <BusinessPageTemplate config={EDSP_CONFIG} />;
}
