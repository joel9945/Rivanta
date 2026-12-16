"use client";

import SubpageHero from "@/components/SubpageHero";
import "@/styles/refined-subpage.css";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const PROJECT_INITIATIVES = [
  {
    id: "init-silica",
    name: "Precipitated Silica Manufacturing Facility",
    vertical: "Advanced Materials",
    status: "Under Development",
    scope:
      "Proposed industrial facility recovering Precipitated Silica from rice husk ash for automobile tyres, rubber compounding, and industrial coatings, alongside ongoing research into silicon precursors.",
    deliverables: [
      "Precipitated Silica recovery and purification from gasification ash",
      "Application discussions with industrial tyre and rubber compounding partners",
      "Zero Liquid Discharge (ZLD) utility integration and process water recycling",
      "Research into silicon precursors for solar and electronics applications",
    ],
  },
  {
    id: "init-saf",
    name: "Sustainable Aviation Fuel Facility",
    vertical: "Aviation Decarbonization",
    status: "Feasibility Stage",
    scope:
      "Proposed facility converting non-food biomass into process gas via gasification, followed by gas conditioning, catalytic fuel synthesis, and refining.",
    deliverables: [
      "Biomass gasification, syngas conditioning, and catalytic fuel synthesis evaluation",
      "Process refining and fuel component alignment for aviation fuel specifications",
      "Non-food agricultural residue supply-chain modeling and lifecycle assessment",
      "Evaluating alignment with emerging aviation fuel off-take frameworks",
    ],
  },
  {
    id: "init-edsp-eocm",
    name: "EDSP / EOCM Renewable Gas & Organic Fertilizer Facility",
    vertical: "Renewable Energy Solutions",
    status: "Engineering & Planning",
    scope:
      "Integrated Exothermal Drying and Sorting Process and Extracting Organic Carbon as Methane (EDSP/EOCM) producing purified biomethane for transport and industry alongside organic soil amendments.",
    deliverables: [
      "Anaerobic digestion and exothermal substrate pre-treatment systems",
      "Gas cleaning and enrichment into high-purity biomethane",
      "Digestate processing into organic soil amendments and fertilizers",
      "Prospective integration with natural gas mobility and industrial supply",
    ],
  },
  {
    id: "init-campus",
    name: "Integrated Industrial Campus & Shared Utilities",
    vertical: "Infrastructure & Utilities",
    status: "Proposed Development",
    scope:
      "Planned integrated industrial campus in Madhya Pradesh co-locating production units with captive power, process heat recovery, closed-loop water treatment, and a technical research facility.",
    deliverables: [
      "Integrated site master plan for production units and logistics handling",
      "Shared utilities covering captive power, heat recovery, and water recycling",
      "Dedicated research and development center for biomass processing",
      "Evaluation of hybrid solar and wind power integration across the campus",
    ],
  },
];

const DEVELOPMENT_PHASES = [
  {
    phase: "Stage 01",
    name: "Feasibility & Baseline Modeling",
    stageStatus: "Baseline Studies Under Review",
    description:
      "Regional agricultural residue availability mapping, milling cluster assessments, material characterization studies, and preliminary mass-balance modeling.",
    deliverables: [
      "Regional biomass availability mapping across agricultural belts",
      "Assessment of precipitated silica extraction and EDSP / EOCM pathways",
      "Preliminary site suitability reviews and logistics evaluation",
      "Structured outreach models for agricultural collectives and milling clusters",
    ],
  },
  {
    phase: "Stage 02",
    name: "Detailed Engineering & Regulatory Preparation",
    stageStatus: "Engineering & Permitting Preparation",
    description:
      "Detailed process engineering, vendor screening, statutory clearance documentation preparation, and commercial off-take framework discussions.",
    deliverables: [
      "Process engineering packages and equipment sizing specifications",
      "Environmental and statutory clearance documentation planning",
      "Utility interconnection and site infrastructure design",
      "Commercial off-take discussions with prospective industrial users",
    ],
  },
  {
    phase: "Stage 03",
    name: "Facility Construction & Commissioning",
    stageStatus: "Planned Execution Phase",
    description:
      "Civil works execution, equipment erection, utility integration, phased commissioning, and commercial production subject to required statutory approvals.",
    deliverables: [
      "Facility construction aligned with applicable industrial safety codes",
      "Installation of automated process control systems",
      "Pre-commissioning testing and quality assurance protocols",
      "Planned distribution to industrial and clean-energy partners",
    ],
  },
];

const OPERATIONAL_STANDARDS = [
  {
    title: "Process Control Automation",
    description:
      "Centralized instrumentation and control systems planned to monitor temperatures, flow rates, and operating parameters for consistent output quality.",
  },
  {
    title: "Continuous Emission Monitoring",
    description:
      "Stack sensors and emission controls planned to maintain compliance with statutory environmental standards and regulatory norms.",
  },
  {
    title: "Industrial Safety Architecture",
    description:
      "Enclosed pneumatic conveying, dust suppression systems, and fire protection engineering designed for agricultural biomass handling environments.",
  },
];

export default function ProjectsPage() {
  const [activePhaseIndex, setActivePhaseIndex] = useState(1);

  return (
    <div className="refined-subpage-page">
      <SubpageHero
        badge=""
        telemetryTag=""
        refined
        title="Developing Modern Infrastructure For"
        highlightedText="Long-Term Capability."
        description="Advancing a portfolio of proposed industrial facilities through feasibility, engineering, infrastructure planning, and phased development."
        imageSrc="/images/hero-facility.png"
        breadcrumbs={[{ label: "Infrastructure & Projects" }]}
        primaryCtaText="Inspect Project Pipeline"
        primaryCtaHref="#pipeline"
        secondaryCtaText="Contact Corporate Office"
        secondaryCtaHref="/contact"
      />

      {/* Project Initiatives Overview */}
      <section id="pipeline" className="py-12 sm:py-16 md:py-28 lg:py-32 bg-[#f6f8f6]">
        <div className="u-container u-container--1 u-container--pad">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
            <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] tracking-tight leading-[1.1] text-[#13271e] reveal-up">
              Core development initiatives.
            </h2>
            <p className="font-sans text-sm md:text-base text-[#13271e]/75 max-w-md reveal-up delay-150 leading-relaxed">
              Every initiative progresses through defined engineering and planning milestones from feasibility through infrastructure execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECT_INITIATIVES.map((init) => (
              <div
                key={init.id}
                className="p-8 md:p-10 rounded-2xl bg-white border border-[#13271e]/12 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4 border-b border-[#13271e]/10 pb-3">
                    <span className="font-sans text-xs font-medium text-[#e06425]">
                      {init.vertical}
                    </span>
                    <span className="font-sans text-xs font-medium text-[#13271e]/65">
                      {init.status}
                    </span>
                  </div>

                  <h3 className="font-sans font-medium text-2xl text-[#13271e] leading-snug pt-1">
                    {init.name}
                  </h3>

                  <p className="font-sans text-sm md:text-[15px] text-[#13271e]/75 font-normal leading-relaxed">
                    {init.scope}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#13271e]/10 space-y-2.5">
                  <div className="font-sans text-xs font-medium text-[#13271e]/65">
                    Key Workstreams
                  </div>
                  <div className="space-y-2">
                    {init.deliverables.map((item, dIdx) => (
                      <div
                        key={dIdx}
                        className="flex items-start gap-2.5 text-sm font-sans text-[#13271e]/80 font-normal"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#2d7a54] flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Phased Roadmap Timeline */}
      <section className="py-12 sm:py-16 md:py-24 lg:py-28 bg-[#eceee9] border-t border-[#13271e]/8">
        <div className="u-container u-container--1 u-container--pad">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] rounded-2xl overflow-hidden border border-[#13271e]/10 group reveal-up delay-100">
                <Image
                  src="/images/projects-engineering-civil.jpg"
                  alt="Civil Engineering and Site Development at Greenfield Facility"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col space-y-8 md:space-y-10">
              <div>
                <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] tracking-tight leading-[1.1] text-[#13271e] reveal-up delay-100">
                  Disciplined execution across defined phases.
                </h2>
                <p className="font-sans text-base md:text-lg text-[#13271e]/80 font-normal mt-4 leading-relaxed reveal-up delay-200">
                  Phased development ensures technical qualification, statutory approvals, and commercial alignment precede major capital deployment.
                </p>
              </div>

              {/* Phase Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {DEVELOPMENT_PHASES.map((p, idx) => (
                  <button
                    key={p.phase}
                    type="button"
                    onClick={() => setActivePhaseIndex(idx)}
                    className={`py-4 px-5 rounded-xl text-left border transition-colors duration-200 cursor-pointer ${
                      activePhaseIndex === idx
                        ? "bg-[#132c21] text-white border-[#132c21]"
                        : "bg-white text-[#13271e] border-[#13271e]/12 hover:border-[#13271e]/35"
                    }`}
                  >
                    <div
                      className={`font-sans text-xs font-medium mb-1 ${
                        activePhaseIndex === idx ? "text-[#f9a65c]" : "text-[#e06425]"
                      }`}
                    >
                      {p.phase}
                    </div>
                    <div className="font-sans text-sm font-medium leading-snug">
                      {p.name}
                    </div>
                  </button>
                ))}
              </div>

              {/* Active Phase Detail */}
              <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#13271e]/12">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#13271e]/10 pb-6 mb-6">
                  <div>
                    <span className="font-sans text-xs font-medium text-[#e06425] block mb-1">
                      {DEVELOPMENT_PHASES[activePhaseIndex].phase}
                    </span>
                    <h3 className="font-sans font-medium text-2xl md:text-3xl text-[#13271e]">
                      {DEVELOPMENT_PHASES[activePhaseIndex].name}
                    </h3>
                  </div>

                  <span className="font-sans text-xs font-medium text-[#13271e]/65">
                    {DEVELOPMENT_PHASES[activePhaseIndex].stageStatus}
                  </span>
                </div>

                <p className="font-sans text-base text-[#13271e]/80 font-normal leading-relaxed mb-6">
                  {DEVELOPMENT_PHASES[activePhaseIndex].description}
                </p>

                <div>
                  <h4 className="font-sans text-xs font-medium text-[#13271e]/65 mb-3">
                    Core Deliverables
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {DEVELOPMENT_PHASES[activePhaseIndex].deliverables.map(
                      (item, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-lg bg-[#f6f8f6] border border-[#13271e]/8 flex items-start gap-3"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#2d7a54] flex-shrink-0 mt-0.5" />
                          <span className="font-sans text-sm text-[#13271e]/85 font-normal">
                            {item}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Standards */}
      <section className="py-12 sm:py-16 md:py-28 lg:py-32 bg-[#f6f8f6]">
        <div className="u-container u-container--1 u-container--pad">
          <div className="max-w-2xl mb-12 md:mb-14">
            <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#13271e] reveal-up">
              Operational safety and reliability.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-14 border-b border-[#13271e]/12 mb-14">
            {OPERATIONAL_STANDARDS.map((sys, idx) => (
              <div key={idx} className="space-y-3">
                <span className="block font-sans text-lg font-medium text-[#e06425]">
                  0{idx + 1}
                </span>
                <h3 className="font-sans font-medium text-xl text-[#13271e]">
                  {sys.title}
                </h3>
                <p className="font-sans text-sm text-[#13271e]/75 font-normal leading-relaxed">
                  {sys.description}
                </p>
              </div>
            ))}
          </div>

          <div className="p-8 sm:p-12 rounded-2xl bg-[#132c21] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <h3 className="font-sans font-medium text-2xl sm:text-3xl">
                Collaborate on industrial development initiatives.
              </h3>
              <p className="font-sans text-sm sm:text-base text-white/75 font-normal">
                Connect with our corporate office to discuss project partnerships, technology collaboration, or equipment supply.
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
