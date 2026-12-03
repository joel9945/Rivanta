"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SubpageHero from "@/components/SubpageHero";
import MarqueeText from "@/components/MarqueeText";
import {
  ArrowRight,
  FileCheck,
} from "lucide-react";

const ORIGIN_PILLARS = [
  {
    number: "01",
    title: "Agricultural Origin",
    description:
      "Silica derived from rice husk represents a new route for resource utilisation, linking agricultural output with industrial value creation.",
  },
  {
    number: "02",
    title: "Material Engineering",
    description:
      "Recovered silica is processed through controlled purification and precipitation to achieve a form suitable for consistent downstream use.",
  },
  {
    number: "03",
    title: "Industrial Relevance",
    description:
      "The resulting material supports applications across tyres and rubber, coatings, specialty products and advanced formulations.",
  },
];

const APPLICATION_AREAS = [
  {
    id: "rubber-tires",
    title: "Automobile Tyres & Rubber",
    role: "Reinforcing Elastomeric Applications",
    headline: "Reinforcing tyre compounds and elastomeric durability.",
    description:
      "Precipitated silica recovered from rice husk ash is evaluated as a reinforcing filler for automobile tyres and industrial rubber, supporting lower rolling resistance and improved tread wear performance.",
    specs: [
      "High specific surface area for polymer dispersion testing",
      "Potential reduction in rolling resistance for vehicle fuel efficiency",
      "Compatibility evaluation with synthetic and natural elastomer matrices",
      "Dependable domestic supply for Indian tyre and rubber manufacturers",
    ],
  },
  {
    id: "coatings-chemicals",
    title: "Paints, Coatings & Specialty Products",
    role: "Rheology Control & Matting Agent",
    headline: "Consistent particle sizing and viscosity control for industrial coatings.",
    description:
      "Engineered particle sizing provides consistent matting, anti-settling, and viscosity control across architectural paints, industrial resins, and protective coatings.",
    specs: [
      "Controlled particle distribution for uniform surface finishes",
      "Thixotropic rheology control in paints and industrial adhesives",
      "Chemically stable with high thermal resistance",
      "Evaluation across solvent-borne and waterborne formulations",
    ],
  },
  {
    id: "construction",
    title: "High-Performance Materials",
    role: "Industrial & Structural Applications",
    headline: "Enhancing structural durability and industrial formulation performance.",
    description:
      "Amorphous precipitated silica functions as an advanced pozzolanic and reinforcing additive, improving compressive strength, reducing permeability, and supporting industrial material durability.",
    specs: [
      "Assessing early and long-term compressive strength development",
      "Evaluated for reduced chemical permeability and abrasion resistance",
      "High reactivity in specialized cementitious and refractory mixes",
      "Pore-structure optimization for high-durability infrastructure",
    ],
  },
  {
    id: "silicon-electronics",
    title: "Silicon for Solar & Electronics",
    role: "Silicon Precursor Evaluation",
    headline: "Developing silicon-based materials through specialised technologies.",
    description:
      "Silica and silicon play important but different roles. Rivanta is evaluating specialised processing technologies to develop silicon-based materials essential to industries such as solar energy and electronics.",
    specs: [
      "Evaluating chemical purity and physical morphology from agricultural residues",
      "Developing silicon materials essential for solar energy and electronics",
      "Targeting reduced reliance on imported industrial materials",
      "Advancing workstreams through phased technical feasibility modeling",
    ],
  },
];

export default function BioSilicaPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <>
      {/* Framed Canvas Hero */}
      <SubpageHero
        badge="Advanced Materials"
        title="The Building Blocks of Technology:"
        highlightedText="Precipitated Silica."
        description="Recovering high-purity Precipitated Silica from agricultural residues and developing silicon-based materials through specialised processing technologies."
        imageSrc="/images/bio-silica-lab.jpg"
        breadcrumbs={[
          { label: "Our Businesses", href: "/#businesses" },
          { label: "Precipitated Silica" },
        ]}
        primaryCtaText="Explore Applications"
        primaryCtaHref="#applications"
        secondaryCtaText="Contact Commercial Desk"
        secondaryCtaHref="/contact"
        telemetryTag="Precipitated Silica • Advanced Materials"
      />

      {/* Infinite Industrial Ticker */}
      <MarqueeText
        phrase="PRECIPITATED SILICA — AUTOMOBILE TYRES & RUBBER — COATINGS & SPECIALTY PRODUCTS — ADVANCED INDUSTRIAL MATERIALS — DOMESTIC SELF-RELIANCE — "
        theme="light"
      />

      {/* Precipitated Silica Origin & Possibility */}
      <section className="py-12 sm:py-16 md:py-24 lg:py-28 bg-[#f6f8f6]">
        <div className="u-container u-container--1 u-container--pad">
          <div className="border-b border-[#13271e]/15 pb-12 sm:pb-14 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_auto] gap-y-10 lg:gap-x-6 items-start">
              {/* Left Narrative Copy */}
              <div className="lg:col-start-1 lg:col-end-6 lg:row-start-1 pt-1">
                <div className="u-ts--1 mb-5 reveal-up">
                  <span className="indicator-dot"></span>
                  <span>Precipitated Silica</span>
                </div>
                <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl lg:text-[3.15rem] tracking-tight leading-[1.1] text-[#13271e] reveal-up delay-100">
                  A different origin. A new industrial possibility.
                </h2>
                <p className="font-sans text-sm sm:text-base text-[#13271e]/80 font-light mt-5 leading-[1.7] max-w-[46ch] reveal-up delay-200">
                  Rice husk offers an alternative silica source for advanced industrial applications. Through recovery, purification and controlled precipitation, agricultural residues can be transformed into a functional material for domestic manufacturing and specialty product development.
                </p>
              </div>

              {/* Right Diagonal Split Visuals */}
              <div className="lg:col-start-6 lg:col-end-13 lg:row-start-1 lg:row-end-3 relative w-full reveal-up delay-150">
                <div className="relative w-full h-[220px] sm:h-[290px] lg:h-[395px] xl:h-[430px] [--slant-1:52px] lg:[--slant-1:120px] [--slant-2:68px] lg:[--slant-2:192px] [--seam:58%] lg:[--seam:56%] [--gap:10px] lg:[--gap:14px]">
                  <div
                    className="absolute top-0 left-0 lg:left-[3%] xl:left-[4%] h-[76%] lg:h-[232px] xl:h-[252px] w-[58%] lg:w-[53%] xl:w-[52%] overflow-hidden"
                    style={{
                      clipPath:
                        "polygon(var(--slant-1) 0, 100% 0, calc(100% - var(--slant-1)) 100%, 0 100%)",
                    }}
                  >
                    <Image
                      src="/Golden Rice Husk Texture.png"
                      alt="Golden rice husk agricultural residue raw material"
                      fill
                      sizes="(max-width: 1024px) 58vw, 38vw"
                      className="object-cover"
                    />
                  </div>
                  <div
                    className="absolute top-0 right-0 h-full lg:h-[372px] xl:h-[404px] overflow-hidden"
                    style={{
                      left: "calc(var(--seam) + var(--gap) - var(--slant-2))",
                      clipPath:
                        "polygon(var(--slant-2) 0, 100% 0, 100% 100%, 0 100%)",
                    }}
                  >
                    <Image
                      src="/White Powder in Glass Petri Dish.png"
                      alt="High-purity precipitated silica white powder in glass petri dish"
                      fill
                      sizes="(max-width: 1024px) 58vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Three Numbered Pillars */}
              <div className="lg:col-start-1 lg:col-end-8 lg:row-start-2 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-7 xl:gap-9 pt-2 lg:pt-6 reveal-up delay-250">
                {ORIGIN_PILLARS.map((pillar) => (
                  <div key={pillar.number} className="space-y-2.5">
                    <span className="block font-sans text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#e06425] leading-none">
                      {pillar.number}
                    </span>
                    <h3 className="font-sans font-medium text-lg xl:text-xl tracking-tight normal-case text-[#13271e] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-[13px] xl:text-sm text-[#13271e]/75 font-light leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications Showcase */}
      <section id="applications" className="py-12 sm:py-16 md:py-24 lg:py-28 bg-[#eceee9] border-t border-[#13271e]/8">
        <div className="u-container u-container--1 u-container--pad">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="u-ts--1 mb-4 reveal-up">
                <span className="indicator-dot"></span>
                <span>Industrial Applications</span>
              </div>
              <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#13271e] reveal-up delay-100">
                Diverse applications across key sectors.
              </h2>
            </div>

            {/* Application Tabs */}
            <div className="flex items-center gap-2 flex-wrap reveal-up delay-200">
              {APPLICATION_AREAS.map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`px-4 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                    activeTab === idx
                      ? "bg-[#132c21] text-white shadow-md font-medium"
                      : "bg-white text-[#13271e]/70 hover:text-[#13271e] hover:bg-white/80 border border-[#13271e]/8"
                  }`}
                >
                  {tab.title}
                </button>
              ))}
            </div>
          </div>

          {/* Active Tab Showcase Card */}
          <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#13271e]/10 shadow-lg card-interactive reveal-up delay-250 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <span className="font-mono text-xs uppercase tracking-wider text-[#e06425] font-semibold">
                Sector: {APPLICATION_AREAS[activeTab].role}
              </span>
              <h3 className="font-sans font-medium text-2xl sm:text-3xl md:text-4xl text-[#13271e] leading-snug">
                {APPLICATION_AREAS[activeTab].headline}
              </h3>
              <p className="font-sans text-base text-[#13271e]/80 font-light leading-relaxed">
                {APPLICATION_AREAS[activeTab].description}
              </p>

              <div className="pt-4 flex items-center gap-4 flex-wrap">
                <Link href="/contact" className="u-btn--1">
                  <span className="btn_label">
                    Engage Commercial Desk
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
                  href="/projects"
                  className="u-btn--3"
                  data-label="View Projects"
                >
                  <span className="btn_label">View Projects</span>
                </Link>
              </div>
            </div>

            {/* Application Features */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-[#f6f8f6] border border-[#13271e]/8 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#13271e] font-semibold border-b border-[#13271e]/10 pb-3">
                <FileCheck className="w-4 h-4 text-[#2d7a54]" />
                <span>Technical Specifications & Assessment</span>
              </div>
              <ul className="space-y-3 font-mono text-xs text-[#13271e]/85">
                {APPLICATION_AREAS[activeTab].specs.map((spec, sIdx) => (
                  <li
                    key={sIdx}
                    className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white border border-[#13271e]/6"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#e06425]" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 text-[11px] font-sans text-[#13271e]/60 font-light">
                *Technical specifications and material parameters are discussed with qualified industrial partners upon formal inquiry.
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
