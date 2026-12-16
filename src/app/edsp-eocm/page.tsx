import React from "react";
import BusinessPageTemplate, {
  type BusinessPageConfig,
} from "@/components/BusinessPageTemplate";

const EDSP_CONFIG: BusinessPageConfig = {
  hero: {
    title: "Energy That Begins With Nature:",
    highlightedText: "EDSP / EOCM.",
    description:
      "Developing domestic renewable gas and clean nutrient infrastructure from agricultural crop residues through Rivanta's EDSP / EOCM platform.",
    imageSrc: "/images/edsp-eocm/edsp-hero.jpg",
    breadcrumbLabel: "EDSP / EOCM",
    primaryCtaText: "Explore Applications",
    secondaryCtaText: "Product Enquiry",
    secondaryCtaHref: "/contact",
  },
  intro: {
    heading: "Clean gaseous fuel and soil value from farm residues.",
    description:
      "Seasonal agricultural residues represent an abundant domestic resource. Through Rivanta's EDSP / EOCM program, organized rural crop biomass is turned into pressurized, methane-rich renewable gas alongside organic soil amendments.",
    leftImage: {
      src: "/images/farm-land.jpg",
      alt: "Indian farmland supporting seasonal crop residue sourcing",
    },
    rightImage: {
      src: "/images/edsp-eocm/edsp-intro-gas.jpg",
      alt: "High-pressure stainless steel renewable gas manifold and gauges",
      objectPositionClass: "object-center",
    },
    pillars: [
      {
        number: "01",
        title: "Regional Sourcing",
        description:
          "Organized agricultural residue aggregation creates dependable feedstock streams while offering farmers an alternative to open-field burning.",
      },
      {
        number: "02",
        title: "Pressurized Renewable Gas",
        description:
          "Purified, methane-rich gaseous fuel metered cleanly as a domestic replacement for imported natural gas in transport and factory heat.",
      },
      {
        number: "03",
        title: "Circular Soil Value",
        description:
          "Nutrient-dense organic co-products are recovered to restore organic carbon and support healthier agricultural soil across local farming belts.",
      },
    ],
  },
  showcase: {
    heading: "Platform Strengths & Output",
    subheading:
      "Integrating closed-vessel plant reliability, pressurized gas quality, and rural biomass partnerships into dependable domestic energy.",
    ariaLabel: "EDSP and EOCM strengths and output",
    items: [
      {
        step: "01",
        title: "Integrated Green Campus",
        summary: "Purpose-built facilities pairing insulated digesters with gas upgrading skids.",
        detail:
          "Planned campus infrastructure combines enclosed digestion domes, stainless upgrading columns, and utility recovery inside one clean operational site.",
        image: "/images/edsp-eocm/edsp-hero.jpg",
        alt: "Forest-green anaerobic digester domes and stainless gas upgrading plant",
        meta: "Campus Infrastructure",
      },
      {
        step: "02",
        title: "Enclosed Plant Systems",
        summary: "Continuous closed-loop handling engineered for stable commercial output.",
        detail:
          "Elevated piping networks and dedicated membrane upgrading modules regulate pressure, purity, and consistent gas output around the clock.",
        image: "/images/edsp-eocm/edsp-plant-system.jpg",
        alt: "Insulated anaerobic digesters and stainless gas upgrading skid",
        meta: "Plant Reliability",
      },
      {
        step: "03",
        title: "Caloric Fuel Quality",
        summary: "High-purity pressurized renewable gas matched to natural gas standards.",
        detail:
          "Metered compression manifolds deliver clean, dry gaseous energy ready for commercial CNG dispensing, pipeline injection, and industrial burners.",
        image: "/images/edsp-eocm/edsp-intro-gas.jpg",
        alt: "Brushed stainless high-pressure gas valves and pressure gauges",
        meta: "Fuel Standards",
      },
      {
        step: "04",
        title: "Industrial Heat Integration",
        summary: "Reliable gaseous energy piped straight into steam and manufacturing headers.",
        detail:
          "Clean stainless distribution skids allow factories to adopt dependable domestic gas across boilers, kilns, and captive thermal operations.",
        image: "/images/edsp-eocm/edsp-thermal.jpg",
        alt: "Industrial factory boiler and gas distribution hall",
        meta: "Thermal Energy",
      },
      {
        step: "05",
        title: "Clean Fleet Fueling",
        summary: "Supporting commercial transit and logistics fleets running on clean gas.",
        detail:
          "Pressurized renewable gas serves city buses, cargo hauliers, and commercial distribution stations seeking domestic lower-emission fuel.",
        image: "/images/edsp-eocm/edsp-mobility.jpg",
        alt: "Silver commercial bus refueling at green clean-gas canopy",
        meta: "Clean Mobility",
      },
    ],
  },
  applications: {
    heading: "Applications",
    description:
      "Reliable clean gaseous fuel and organic agricultural co-products built for transport fleets, factory heat, and rural supply chains.",
    ctaLabel: "Product Enquiry",
    ctaHref: "/contact",
    cards: [
      {
        title: "Clean Mobility & Fleets",
        description:
          "Supplying compressed renewable gas for commercial buses, regional hauliers, and clean-fuel dispensing networks.",
        image: "/images/edsp-eocm/edsp-mobility.jpg",
        alt: "Commercial passenger bus refueling at compressed gas station",
        spanClass: "lg:col-span-7",
      },
      {
        title: "Industrial Thermal Systems",
        description:
          "Providing dependable domestic gaseous fuel piped directly into factory boilers, steam manifolds, and process heaters.",
        image: "/images/edsp-eocm/edsp-thermal.jpg",
        alt: "Industrial boiler hall with insulated stainless gas manifolds",
        spanClass: "lg:col-span-5",
      },
      {
        title: "Plant & Grid Supply",
        description:
          "Delivering metered high-purity gas compatible with city gas networks and high-pressure cascade off-take logistics.",
        image: "/images/edsp-eocm/edsp-plant-system.jpg",
        alt: "Modern digester domes and stainless gas upgrading module",
        spanClass: "lg:col-span-5",
      },
      {
        title: "Organic Fertilizers & Rural Networks",
        description:
          "Connecting structured paddy-straw sourcing with organic soil recovery to return lasting agronomic value to farmland.",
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
