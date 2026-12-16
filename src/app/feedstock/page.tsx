import React from "react";
import Link from "next/link";
import Image from "next/image";
import SubpageHero from "@/components/SubpageHero";
import "@/styles/refined-subpage.css";
import { ArrowRight } from "lucide-react";

const SOURCING_PILLARS = [
  {
    number: "01",
    title: "Regional Aggregation Hubs",
    description:
      "Planning centralized collection and pre-treatment hubs near high-density agricultural clusters to optimize regional logistics and supply reliability.",
  },
  {
    number: "02",
    title: "Enclosed Storage & Safety",
    description:
      "Designing modern covered storage facilities equipped with moisture testing, ventilation controls, and dust suppression systems engineered for agricultural biomass.",
  },
  {
    number: "03",
    title: "Quality Verification Gates",
    description:
      "Developing inbound inspection protocols to assess moisture levels and material composition before processing, supporting operational consistency.",
  },
  {
    number: "04",
    title: "Farmer & Miller Partnerships",
    description:
      "Structuring direct procurement frameworks with regional millers and Farmer Producer Organizations (FPOs) to provide commercial alternatives for crop residues.",
  },
];

const CIRCULAR_FLOW = [
  {
    index: "01",
    title: "Value Beyond the Harvest",
    text: "Agricultural residues represent an important yet underutilized resource. Rivanta aims to support their productive use through organized industrial development.",
    bg: "#fae9dc",
    textColor: "#13271e",
    accent: "#c85218",
  },
  {
    index: "02",
    title: "Industrial Processing",
    text: "Biomass is converted into biogenic materials, clean biomethane, and process utilities through energy-efficient manufacturing operations.",
    bg: "#d6e8dc",
    textColor: "#13271e",
    accent: "#216142",
  },
  {
    index: "03",
    title: "Soil Health Reintegration",
    text: "Enriched organic digestate is returned to agricultural soils as fermented organic manure, replenishing carbon and nutrients for farming communities.",
    bg: "#132c21",
    textColor: "#ffffff",
    accent: "#f9a65c",
  },
];

export default function FeedstockPage() {
  return (
    <div className="refined-subpage-page">
      <SubpageHero
        badge=""
        telemetryTag=""
        refined
        title="Building Resilient Supply Chains For"
        highlightedText="Agricultural Biomass."
        description="Developing structured agricultural residue procurement and logistics networks to support reliable industrial feedstock supply."
        imageSrc="/images/feedstock-aggregation.jpg"
        breadcrumbs={[
          { label: "Our Businesses", href: "/#businesses" },
          { label: "Feedstock Sourcing" },
        ]}
        primaryCtaText="Partner as Sourcing Supplier"
        primaryCtaHref="/contact"
        secondaryCtaText="Explore Precipitated Silica"
        secondaryCtaHref="/bio-silica"
      />

      {/* Sourcing Strategy Editorial */}
      <section className="py-12 sm:py-16 md:py-28 lg:py-32 bg-[#f6f8f6]">
        <div className="u-container u-container--1 u-container--pad">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] rounded-2xl overflow-hidden border border-[#13271e]/10 group reveal-up delay-100">
                <Image
                  src="/images/feedstock-rural-aggregation.jpg"
                  alt="Rural Biomass Collection and Aggregation Depot"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col space-y-8 md:space-y-10">
              <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] tracking-tight leading-[1.1] text-[#13271e] reveal-up delay-100">
                A more productive use of domestic resources.
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[#13271e]/80 text-base md:text-lg font-normal leading-relaxed reveal-up delay-200">
                <p>
                  Industrial processing requires consistency in material quality, predictable delivery schedules, and transparent procurement logistics. Our aggregation framework establishes direct partnerships with milling networks and Farmer Producer Organizations.
                </p>
                <p>
                  By creating organized, dependable procurement channels for crop residues, we support rural livelihoods while contributing to reduced seasonal residue burning across key agricultural belts.
                </p>
              </div>

              {/* Clean Architectural Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#13271e]/12">
                {SOURCING_PILLARS.map((p) => (
                  <div key={p.number} className="space-y-2">
                    <span className="block font-sans text-lg font-medium text-[#e06425]">
                      {p.number}
                    </span>
                    <h3 className="font-sans font-medium text-xl text-[#13271e]">
                      {p.title}
                    </h3>
                    <p className="font-sans text-sm text-[#13271e]/75 font-normal leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center gap-4 flex-wrap reveal-up delay-300">
                <Link href="/contact" className="u-btn--1">
                  <span className="btn_label">
                    Become a Sourcing Partner
                    <div className="label_corner">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="48"
                        fill="none"
                        viewBox="0 0 18 48"
                      >
                        <path
                          fill="currentColor"
                          d="M0 0h5.63c7.808 0 13.536 7.337 11.642 14.91l-6.09 24.359A11.527 11.527 0 0 1 0 48V0Z"
                        />
                      </svg>
                    </div>
                  </span>
                  <i className="btn_icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="51"
                      height="48"
                      fill="none"
                      viewBox="0 0 51 48"
                    >
                      <path
                        fill="currentColor"
                        d="M6.728 9.09A12 12 0 0 1 18.369 0H39c6.627 0 12 5.373 12 12v24c0 6.627-5.373 12-12 12H12.37C4.561 48-1.167 40.663.727 33.09l6-24Z"
                      />
                    </svg>
                    <ArrowRight className="w-4 h-4 btn_icon_arrow" />
                  </i>
                </Link>

                <Link
                  href="/bio-silica"
                  className="u-btn--3"
                  data-label="Explore Precipitated Silica"
                >
                  <span className="btn_label">Explore Precipitated Silica</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Circular Resource Sequence */}
      <section className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
          {CIRCULAR_FLOW.map((card, idx) => {
            const isDark = card.textColor === "#ffffff";
            return (
              <div
                key={card.index}
                style={{ backgroundColor: card.bg, color: card.textColor }}
                className={`p-8 md:p-12 lg:p-14 flex flex-col justify-between min-h-[300px] md:min-h-[360px] reveal-up delay-${(idx + 1) * 100}`}
              >
                <span
                  className="font-sans text-2xl font-medium"
                  style={{ color: card.accent }}
                >
                  {card.index}
                </span>

                <div className="space-y-3 pt-10">
                  <h3 className="font-sans font-medium text-2xl md:text-3xl tracking-tight leading-tight">
                    {card.title}
                  </h3>
                  <p
                    className={`font-sans text-sm md:text-base leading-relaxed font-normal ${
                      isDark ? "text-white/80" : "text-[#13271e]/80"
                    }`}
                  >
                    {card.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
