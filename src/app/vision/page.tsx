"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import SubpageHero from "@/components/SubpageHero";
import "@/styles/refined-subpage.css";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const STRATEGIC_ISSUES = [
  {
    id: "nature-dependency",
    index: "01",
    title: "Decoupling from Finite Mineral Extraction",
    concern:
      "Heavy industry has historically depended on non-renewable geological quarrying—excavating mineral silica deposits and depleting freshwater aquifers.",
    response:
      "Rivanta develops industrial routes rooted in annually replenishable agricultural residues such as rice husk, recovering Precipitated Silica without mineral quarrying.",
    focus: "Agricultural Rather Than Mined Origin",
  },
  {
    id: "stubble-burning",
    index: "02",
    title: "Structured Alternative to Crop-Residue Burning",
    concern:
      "Every harvest season, millions of tonnes of surplus crop residues are burned across agrarian corridors, creating severe seasonal particulate pollution across northern and central India.",
    response:
      "Through organized procurement connecting rice mills and farming networks, we channel agricultural residues into Precipitated Silica, silicon research, and EDSP / EOCM renewable gas.",
    focus: "Productive Alternative to Field Burning",
  },
  {
    id: "soil-health",
    index: "03",
    title: "Returning Carbon & Nutrients to Agricultural Soil",
    concern:
      "Intensive cropping cycles and chemical fertilization have steadily lowered soil organic carbon and natural moisture retention across regional farmland.",
    response:
      "Anaerobic digestate and carbon-rich process solids from our proposed operations are evaluated for organic soil amendments, returning nutrients back to agricultural land.",
    focus: "Nutrient & Carbon Circularity",
  },
  {
    id: "supply-chain",
    index: "04",
    title: "Strengthening Domestic Industrial Supply Chains",
    concern:
      "Indian manufacturing relies substantially on imported feedstocks and specialty silica inputs for tyres, rubber compounding, and clean fuels.",
    response:
      "Establishing domestic Precipitated Silica, renewable gas, and aviation fuel capability supports industrial resilience using Indian biomass.",
    focus: "Domestic Manufacturing Capability",
  },
  {
    id: "agrarian-equity",
    index: "05",
    title: "Reliable Rural Residue Procurement",
    concern:
      "Crop residues often remain uncollected due to seasonal logistics bottlenecks and the lack of consistent industrial buyers.",
    response:
      "We establish commercial aggregation frameworks with regional millers and Farmer Producer Organizations to anchor dependable biomass sourcing.",
    focus: "Structured Feedstock Procurement",
  },
];

const VISION_PILLARS = [
  {
    index: "01",
    title: "Ecological Stewardship",
    description:
      "Planning facilities with Zero Liquid Discharge (ZLD) as a core design objective, closed-loop water recycling, and waste-heat recovery.",
    bg: "#fae9dc",
    textColor: "#13271e",
    accent: "#c85218",
  },
  {
    index: "02",
    title: "Integrated Resource Recovery",
    description:
      "Co-locating biomass streams so outputs—from Precipitated Silica and EDSP/EOCM gas to organic soil amendments—serve productive commercial markets.",
    bg: "#d6e8dc",
    textColor: "#13271e",
    accent: "#216142",
  },
  {
    index: "03",
    title: "Institutional Accountability",
    description:
      "Operating with disciplined governance, statutory compliance planning, and transparent environmental reporting across every phase of development.",
    bg: "#132c21",
    textColor: "#ffffff",
    accent: "#f9a65c",
  },
];

export default function VisionPage() {
  const [activeIssue, setActiveIssue] = useState(0);

  return (
    <div className="refined-subpage-page">
      <SubpageHero
        badge=""
        telemetryTag=""
        refined
        title="Industrial Progress Beyond"
        highlightedText="Resource Depletion."
        description="Strengthening India's industrial capabilities by connecting domestic agricultural resources with modern manufacturing and clean energy."
        imageSrc="/images/company-innovation.jpg"
        breadcrumbs={[
          { label: "Company", href: "/about" },
          { label: "Vision & Purpose" },
        ]}
        primaryCtaText="Explore Strategic Priorities"
        primaryCtaHref="#core-challenges"
        secondaryCtaText="About Our Enterprise"
        secondaryCtaHref="/about"
      />

      {/* Guiding Philosophy */}
      <section className="py-12 sm:py-16 md:py-28 lg:py-32 bg-[#f6f8f6]">
        <div className="u-container u-container--1 u-container--pad">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] rounded-2xl overflow-hidden border border-[#13271e]/10 group reveal-up delay-100">
                <Image
                  src="/images/vision-ecological-industry.jpg"
                  alt="Industrial Progress Harmonized with Rural Agriculture"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col space-y-8 md:space-y-10">
              <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] tracking-tight leading-[1.1] text-[#13271e] reveal-up delay-100">
                Rethinking heavy industry&apos;s relationship with the natural world.
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[#13271e]/80 text-base md:text-lg font-normal leading-relaxed reveal-up delay-200">
                <p>
                  Industrial manufacturing has long depended on extractive cycles—quarrying finite mineral deposits, consuming fossil fuels, and leaving post-harvest crop residues uncollected.
                </p>
                <p>
                  Rivanta Green was incorporated to connect agricultural residue cycles with domestic industrial production, creating functional materials and clean energy from annually replenished harvests.
                </p>
              </div>

              <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#13271e]/12 space-y-3">
                <p className="font-sans text-2xl sm:text-3xl font-normal text-[#13271e] tracking-tight leading-snug">
                  &ldquo;Building Industrial Value From India&apos;s Resources.&rdquo;
                </p>
                <p className="font-sans text-sm text-[#13271e]/75 font-normal leading-relaxed">
                  A commitment to domestic manufacturing strength, ecological responsibility, and commercial alignment with regional agriculture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Five Strategic Priorities Matrix */}
      <section id="core-challenges" className="py-12 sm:py-16 md:py-28 lg:py-32 bg-[#eceee9] border-t border-[#13271e]/8">
        <div className="u-container u-container--1 u-container--pad">
          <div className="max-w-2xl mb-12">
            <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#13271e] reveal-up">
              Five challenges shaping our work.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
            {STRATEGIC_ISSUES.map((issue, idx) => {
              const isSelected = activeIssue === idx;
              return (
                <button
                  key={issue.id}
                  type="button"
                  onClick={() => setActiveIssue(idx)}
                  className={`p-5 rounded-xl text-left border transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#132c21] text-white border-[#132c21]"
                      : "bg-white text-[#13271e] border-[#13271e]/12 hover:border-[#13271e]/35"
                  }`}
                >
                  <span
                    className={`block font-sans text-sm font-medium mb-1.5 ${
                      isSelected ? "text-[#f9a65c]" : "text-[#e06425]"
                    }`}
                  >
                    {issue.index}
                  </span>
                  <h3 className="font-sans font-medium text-sm leading-snug">
                    {issue.title}
                  </h3>
                </button>
              );
            })}
          </div>

          <div className="p-8 sm:p-12 rounded-2xl bg-white border border-[#13271e]/12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7 space-y-6">
                <h3 className="font-sans font-medium text-2xl sm:text-3xl text-[#13271e] leading-snug">
                  {STRATEGIC_ISSUES[activeIssue].title}
                </h3>

                <div className="space-y-1.5">
                  <div className="font-sans text-xs font-medium text-[#13271e]/60">
                    The Challenge
                  </div>
                  <p className="font-sans text-sm sm:text-base text-[#13271e]/80 font-normal leading-relaxed">
                    {STRATEGIC_ISSUES[activeIssue].concern}
                  </p>
                </div>

                <div className="space-y-1.5 pt-4 border-t border-[#13271e]/10">
                  <div className="font-sans text-xs font-medium text-[#216142]">
                    Our Direction
                  </div>
                  <p className="font-sans text-sm sm:text-base text-[#13271e]/85 font-normal leading-relaxed">
                    {STRATEGIC_ISSUES[activeIssue].response}
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-4 flex-wrap">
                  <Link href="/bio-silica" className="u-btn--1">
                    <span className="btn_label">
                      Explore Precipitated Silica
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
                    href="/edsp-eocm"
                    className="u-btn--3"
                    data-label="View EDSP / EOCM Solutions"
                  >
                    <span className="btn_label">View EDSP / EOCM Solutions</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 p-7 rounded-xl bg-[#f6f8f6] border border-[#13271e]/10 space-y-4">
                <div>
                  <div className="font-sans text-xs font-medium text-[#13271e]/60 mb-1">
                    Strategic Focus
                  </div>
                  <div className="font-sans font-medium text-lg text-[#13271e]">
                    {STRATEGIC_ISSUES[activeIssue].focus}
                  </div>
                </div>

                <p className="font-sans text-sm text-[#13271e]/75 font-normal leading-relaxed">
                  Aligning regional agrarian sourcing with industrial conversion technologies to strengthen domestic material and energy self-reliance.
                </p>

                <div className="pt-3 border-t border-[#13271e]/10">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#e06425] hover:underline"
                  >
                    <span>Contact Corporate Office</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Institutional Principles */}
      <section className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
          {VISION_PILLARS.map((val, idx) => {
            const isDark = val.textColor === "#ffffff";
            return (
              <div
                key={val.index}
                style={{ backgroundColor: val.bg, color: val.textColor }}
                className={`p-8 md:p-12 lg:p-14 flex flex-col justify-between min-h-[300px] md:min-h-[360px] reveal-up delay-${(idx + 1) * 100}`}
              >
                <span
                  className="font-sans text-2xl font-medium"
                  style={{ color: val.accent }}
                >
                  {val.index}
                </span>

                <div className="space-y-3 pt-10">
                  <h3 className="font-sans font-medium text-2xl md:text-3xl tracking-tight leading-tight">
                    {val.title}
                  </h3>
                  <p
                    className={`font-sans text-sm md:text-base leading-relaxed font-normal ${
                      isDark ? "text-white/80" : "text-[#13271e]/80"
                    }`}
                  >
                    {val.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Corporate Dialogue Callout */}
      <section className="py-12 sm:py-16 md:py-28 lg:py-32 bg-[#f6f8f6]">
        <div className="u-container u-container--1 u-container--pad">
          <div className="p-8 sm:p-12 rounded-2xl bg-[#132c21] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <h3 className="font-sans font-normal text-2xl sm:text-3xl md:text-4xl">
                Partner with us in building domestic industrial value.
              </h3>
              <p className="font-sans text-sm md:text-base text-white/75 font-normal leading-relaxed">
                We welcome dialogue with agricultural bodies, industrial buyers, research institutions, and engineering partners who share a commitment to resource-efficient manufacturing.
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
