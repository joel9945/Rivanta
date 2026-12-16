"use client";

import SubpageHero from "@/components/SubpageHero";
import "@/styles/refined-subpage.css";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const STEWARDSHIP_PILLARS = [
  {
    id: "water-stewardship",
    number: "01",
    title: "Industrial Water Stewardship",
    alignment: "Closed-Loop Design Objective",
    description:
      "Planning facilities with Zero Liquid Discharge (ZLD) as a primary engineering objective where applicable, incorporating multi-stage water recycling to reduce freshwater draw.",
  },
  {
    id: "air-emissions",
    number: "02",
    title: "Air Quality & Emission Controls",
    alignment: "Continuous Emission Monitoring",
    description:
      "Integrating continuous emission monitoring systems (CEMS), baghouse filtration, and enclosed pneumatic handling to manage particulate matter and process emissions.",
  },
  {
    id: "energy-efficiency",
    number: "03",
    title: "Solar & Wind Energy Integration",
    alignment: "Captive Renewable Power",
    description:
      "Evaluating solar PV arrays and wind power integration alongside process waste-heat recovery to diversify campus power and minimize fossil electricity consumption.",
  },
  {
    id: "circular-byproducts",
    number: "04",
    title: "Biochar & Circular By-Products",
    alignment: "Material & Nutrient Recovery",
    description:
      "Evaluating carbon-rich solids for biochar and carbon fibre development, while converting anaerobic digestate into organic soil amendments for regional farmland.",
  },
];

const FRAMEWORK_STAGES = [
  {
    step: "01",
    phase: "Resource Sourcing",
    title: "Agricultural Residue Utilization",
    focus: "Supply Chain Traceability",
    description:
      "Organizing regional procurement of agricultural residues through structured partnerships, providing a practical route into industrial production and an alternative to open-field burning.",
    deliverable: "Verified regional residue sourcing",
  },
  {
    step: "02",
    phase: "Thermal Efficiency",
    title: "Energy-Efficient Process Design",
    focus: "Heat Exchange Integration",
    description:
      "Designing conversion systems with integrated heat-exchange loops so thermal energy generated during processing is captured and reused across plant utilities.",
    deliverable: "Balanced campus thermal energy integration",
  },
  {
    step: "03",
    phase: "Water Conservation",
    title: "Closed-Loop Water Management",
    focus: "Water Recycling Loops",
    description:
      "Applying membrane filtration and condensate recovery systems to treat and reuse process water throughout facility operations.",
    deliverable: "Closed-loop process water engineering",
  },
  {
    step: "04",
    phase: "Material Reintegration",
    title: "Circular Materials & Downstream Use",
    focus: "By-Product Recovery",
    description:
      "Developing industrial channels for Precipitated Silica, biochar evaluation, and organic soil amendments so recovered biomass outputs serve constructive downstream uses.",
    deliverable: "Structured resource recovery accounting",
  },
];

export default function SustainabilityPage() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <div className="refined-subpage-page">
      <SubpageHero
        badge=""
        telemetryTag=""
        refined
        title="Responsible Engineering For"
        highlightedText="Sustainable Industrial Growth."
        description="Embedding resource efficiency, responsible water management, emissions control, and circular material utilization into industrial development."
        imageSrc="/images/hero-facility.png"
        breadcrumbs={[{ label: "Sustainability" }]}
        primaryCtaText="Review Operational Pillars"
        primaryCtaHref="#pillars"
        secondaryCtaText="Explore Feedstock Sourcing"
        secondaryCtaHref="/feedstock"
      />

      {/* Core Stewardship Pillars */}
      <section id="pillars" className="py-12 sm:py-16 md:py-28 lg:py-32 bg-[#f6f8f6]">
        <div className="u-container u-container--1 u-container--pad">
          <div className="max-w-3xl mb-12 md:mb-16">
            <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] tracking-tight leading-[1.1] text-[#13271e] reveal-up">
              Four pillars of responsible industrial operations.
            </h2>
            <p className="font-sans text-base md:text-lg text-[#13271e]/80 font-normal mt-4 leading-relaxed reveal-up delay-150">
              Project planning incorporates environmental engineering priorities across water conservation, emissions management, energy efficiency, and circular by-product recovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STEWARDSHIP_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="p-8 md:p-10 rounded-2xl bg-white border border-[#13271e]/12 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-[#13271e]/10 pb-3">
                    <span className="font-sans text-lg font-medium text-[#e06425]">
                      {pillar.number}
                    </span>
                    <span className="font-sans text-xs font-medium text-[#13271e]/65">
                      {pillar.alignment}
                    </span>
                  </div>

                  <h3 className="font-sans font-medium text-2xl text-[#13271e] pt-1">
                    {pillar.title}
                  </h3>

                  <p className="font-sans text-sm md:text-[15px] text-[#13271e]/75 font-normal leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Environmental Management Framework */}
      <section className="py-12 sm:py-16 md:py-24 lg:py-28 bg-[#eceee9] border-t border-[#13271e]/8">
        <div className="u-container u-container--1 u-container--pad">
          <div className="max-w-2xl mb-12">
            <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#13271e] reveal-up">
              Integrated resource management.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {FRAMEWORK_STAGES.map((stage, idx) => {
              const isSelected = activeStage === idx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`p-6 rounded-xl text-left border transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#132c21] text-white border-[#132c21]"
                      : "bg-white text-[#13271e] border-[#13271e]/12 hover:border-[#13271e]/35"
                  }`}
                >
                  <span
                    className={`block font-sans text-lg font-medium mb-2 ${
                      isSelected ? "text-[#f9a65c]" : "text-[#e06425]"
                    }`}
                  >
                    {stage.step}
                  </span>
                  <h3 className="font-sans font-medium text-base mb-1">
                    {stage.title}
                  </h3>
                  <span
                    className={`font-sans text-xs block ${
                      isSelected ? "text-white/70" : "text-[#13271e]/60"
                    }`}
                  >
                    {stage.phase}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="p-8 sm:p-12 rounded-2xl bg-white border border-[#13271e]/12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="font-sans text-xs font-medium text-[#e06425]">
                  Stage {FRAMEWORK_STAGES[activeStage].step} &middot; {FRAMEWORK_STAGES[activeStage].phase}
                </div>

                <h3 className="font-sans font-medium text-2xl sm:text-3xl text-[#13271e]">
                  {FRAMEWORK_STAGES[activeStage].title}
                </h3>

                <p className="font-sans text-base text-[#13271e]/80 font-normal leading-relaxed">
                  {FRAMEWORK_STAGES[activeStage].description}
                </p>

                <div className="pt-2 flex items-center gap-2 text-sm font-sans text-[#216142]">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>{FRAMEWORK_STAGES[activeStage].deliverable}</span>
                </div>
              </div>

              <div className="lg:col-span-4 p-6 rounded-xl bg-[#f6f8f6] border border-[#13271e]/10 space-y-3">
                <div className="font-sans text-xs font-medium text-[#13271e]/60">
                  Engineering Focus
                </div>
                <div className="font-sans font-medium text-xl text-[#13271e]">
                  {FRAMEWORK_STAGES[activeStage].focus}
                </div>
                <p className="font-sans text-sm text-[#13271e]/75 font-normal leading-relaxed">
                  Evaluated against applicable industrial environmental standards and regional regulatory clearances.
                </p>
                <div className="pt-3 border-t border-[#13271e]/10">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#e06425] hover:underline"
                  >
                    <span>Contact Corporate Office</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Governance Callout */}
      <section className="py-12 sm:py-16 md:py-28 lg:py-32 bg-[#f6f8f6]">
        <div className="u-container u-container--1 u-container--pad">
          <div className="p-8 sm:p-12 rounded-2xl bg-[#132c21] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <h3 className="font-sans font-normal text-2xl sm:text-3xl md:text-4xl">
                Planning for environmental accountability and transparency.
              </h3>
              <p className="font-sans text-sm md:text-base text-white/75 font-normal leading-relaxed">
                We maintain a clear distinction between project design targets and operational performance. Water reuse systems, emissions controls, and resource accounting are structured around applicable statutory guidelines.
              </p>
            </div>

            <Link href="/contact" className="u-btn--1 flex-shrink-0">
              <span className="btn_label">
                Contact Corporate Office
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
          </div>
        </div>
      </section>
    </div>
  );
}
