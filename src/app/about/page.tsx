"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import SubpageHero from "@/components/SubpageHero";
import "@/styles/refined-subpage.css";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const STRATEGIC_VALUES = [
  {
    index: "01",
    title: "Rooted in Agriculture",
    description:
      "Connecting India's agricultural resources with modern manufacturing, sustainable fuels, and cleaner energy solutions to build long-term domestic industrial strength.",
    bg: "#fae9dc",
    textColor: "#13271e",
    accent: "#c85218",
  },
  {
    index: "02",
    title: "Resource Efficiency",
    description:
      "Integrating closed-loop resource recovery, recoverable process heat evaluation, and Zero Liquid Discharge (ZLD) water loops to optimize overall campus efficiency.",
    bg: "#d6e8dc",
    textColor: "#13271e",
    accent: "#216142",
  },
  {
    index: "03",
    title: "Corporate Accountability",
    description:
      "Operating with disciplined corporate governance, statutory compliance planning, continuous emission monitoring, and transparent environmental reporting.",
    bg: "#132c21",
    textColor: "#ffffff",
    accent: "#f9a65c",
  },
];

const DEVELOPMENT_MILESTONES = [
  {
    stage: "Stage 01 — Project Planning",
    title: "Feedstock Sourcing & Supply Chain Modeling",
    detail:
      "Developing regional agricultural residue collection frameworks, engaging prospective milling partners, and evaluating material handling logistics.",
  },
  {
    stage: "Stage 02 — In Preparation",
    title: "Proposed Integrated Industrial Campus",
    detail:
      "Advancing process engineering packages, site infrastructure planning, and statutory clearance preparation for the proposed industrial development in Madhya Pradesh.",
  },
  {
    stage: "Stage 03 — Strategic Evaluation",
    title: "Commercial Structuring & Downstream Pathways",
    detail:
      "Evaluating prospective industrial off-take arrangements, technology licensor qualification, and downstream biogenic material applications.",
  },
];

const STRATEGIC_PRIORITIES = [
  {
    title: "Industrial Self-Reliance",
    description:
      "Strengthening domestic manufacturing capabilities across Precipitated Silica and renewable fuels, reducing reliance on imported industrial materials.",
  },
  {
    title: "Structured Biomass Sourcing",
    description:
      "Establishing purchasing and collection networks connecting farmers and rice mills with industrial facilities, creating an alternative to open-field burning.",
  },
  {
    title: "Integrated Industrial Campus",
    description:
      "Planning an integrated campus in Madhya Pradesh, co-locating Precipitated Silica, Sustainable Aviation Fuel, and EDSP/EOCM facilities with shared utilities.",
  },
  {
    title: "Regional Employment & R&D",
    description:
      "Creating regional technical and operational roles alongside a dedicated research and development facility focused on biomass processing.",
  },
];

export default function AboutPage() {
  const [activeMilestone, setActiveMilestone] = useState(1);

  return (
    <div className="refined-subpage-page">
      <SubpageHero
        badge=""
        telemetryTag=""
        refined
        title="Building Industrial Value From"
        highlightedText="India's Resources."
        description="Rivanta Green is an Indian industrial enterprise developing a diversified portfolio of strategic manufacturing and clean-energy initiatives."
        imageSrc="/images/company-innovation.jpg"
        breadcrumbs={[{ label: "About Us" }]}
        primaryCtaText="Explore Projects"
        primaryCtaHref="/projects"
        secondaryCtaText="Contact Corporate Office"
        secondaryCtaHref="/contact"
      />

      {/* Corporate Overview & Purpose */}
      <section className="py-12 sm:py-16 md:py-28 lg:py-32 bg-[#f6f8f6]">
        <div className="u-container u-container--1 u-container--pad">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] rounded-2xl overflow-hidden border border-[#13271e]/10 group reveal-up delay-100">
                <Image
                  src="/images/about-industrial-plant-ground.jpg"
                  alt="Rivanta Green Sustainable Bio-Refinery Campus"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col space-y-8 md:space-y-10">
              <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] tracking-tight leading-[1.1] text-[#13271e] reveal-up delay-100">
                Industrial development built on responsible resource use.
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[#13271e]/80 text-base md:text-lg font-normal leading-relaxed reveal-up delay-200">
                <p>
                  India generates substantial volumes of agricultural residues every harvest season. Without structured industrial demand and organized collection logistics, valuable economic potential remains unutilized.
                </p>
                <p>
                  Rivanta Green Innovative Ventures Private Limited was incorporated to convert these renewable resources into high-value industrial inputs: precipitated silica, green silicon materials, EDSP / EOCM renewable gas, and circular co-products.
                </p>
              </div>

              {/* Vision & Mission */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 reveal-up delay-300">
                <div className="p-8 rounded-2xl bg-white border border-[#13271e]/12 space-y-3">
                  <h3 className="font-sans font-medium text-xl text-[#13271e]">
                    The Future We Envision
                  </h3>
                  <p className="font-sans text-sm text-[#13271e]/75 font-normal leading-relaxed">
                    To build a future where India&apos;s agricultural resources support cleaner energy, advanced manufacturing, and stronger domestic industries—reducing import dependence and creating durable regional value.
                  </p>
                </div>

                <div className="p-8 rounded-2xl bg-[#d6e8dc] text-[#13271e] space-y-3">
                  <h3 className="font-sans font-medium text-xl text-[#13271e]">
                    The Purpose That Drives Us
                  </h3>
                  <p className="font-sans text-sm text-[#13271e]/85 font-normal leading-relaxed">
                    To transform agricultural residues into industrial materials and clean energy through reliable engineering and responsible manufacturing for industries, farmers, and local communities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Priorities */}
      <section className="py-12 sm:py-16 md:py-24 lg:py-28 bg-white border-t border-[#13271e]/8">
        <div className="u-container u-container--1 u-container--pad">
          <div className="max-w-3xl mb-12 md:mb-16">
            <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.15] text-[#13271e] reveal-up">
              Four strategic priorities guiding our development.
            </h2>
            <p className="font-sans text-base md:text-lg text-[#13271e]/75 font-normal mt-4 reveal-up delay-150">
              Each priority connects commercial discipline with domestic industrial self-reliance and regional agricultural supply chains.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-[#13271e]/12 divide-y md:divide-y-0 md:divide-x divide-[#13271e]/12">
            {STRATEGIC_PRIORITIES.map((item, idx) => (
              <div key={idx} className="py-8 md:px-6 first:md:pl-0 last:md:pr-0 space-y-3">
                <span className="block font-sans text-lg font-medium text-[#e06425]">
                  0{idx + 1}
                </span>
                <h3 className="font-sans font-medium text-lg text-[#13271e]">
                  {item.title}
                </h3>
                <p className="font-sans text-sm text-[#13271e]/75 font-normal leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Institutional Principles Trio */}
      <section className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
          {STRATEGIC_VALUES.map((val, idx) => {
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

      {/* Industrial Development Phasing & Outlook */}
      <section className="py-12 sm:py-16 md:py-28 lg:py-32 bg-[#eceee9] border-t border-[#13271e]/8">
        <div className="u-container u-container--1 u-container--pad">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5 relative group reveal-up delay-100">
              <div className="relative aspect-[4/3] lg:aspect-[3/4] w-full rounded-2xl overflow-hidden border border-[#13271e]/10">
                <Image
                  src="/images/company-innovation.jpg"
                  alt="Rivanta Industrial Engineering Development"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col space-y-6 md:space-y-8 reveal-up delay-200">
              <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.12] text-[#13271e]">
                A disciplined approach to long-term industrial capability.
              </h2>

              <p className="font-sans text-base md:text-lg text-[#13271e]/80 font-normal leading-relaxed">
                Industrial development requires disciplined execution, verified engineering standards, and reliable feedstock networks. We evaluate every initiative against stringent commercial and operational benchmarks.
              </p>

              <div className="space-y-4 pt-2">
                {DEVELOPMENT_MILESTONES.map((m, idx) => (
                  <button
                    key={m.title}
                    type="button"
                    onClick={() => setActiveMilestone(idx)}
                    className={`w-full text-left p-6 rounded-xl border transition-colors duration-200 cursor-pointer ${
                      activeMilestone === idx
                        ? "bg-[#132c21] text-white border-[#132c21]"
                        : "bg-white text-[#13271e] border-[#13271e]/12 hover:border-[#13271e]/35"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span
                        className={`font-sans text-xs font-medium ${
                          activeMilestone === idx ? "text-[#f9a65c]" : "text-[#e06425]"
                        }`}
                      >
                        {m.stage}
                      </span>
                      <CheckCircle2
                        className={`w-4 h-4 ${
                          activeMilestone === idx ? "text-[#f9a65c]" : "text-[#2d7a54]"
                        }`}
                      />
                    </div>
                    <h3 className="font-sans font-medium text-lg mb-1">
                      {m.title}
                    </h3>
                    <p
                      className={`font-sans text-xs sm:text-sm font-normal leading-relaxed ${
                        activeMilestone === idx ? "text-white/75" : "text-[#13271e]/75"
                      }`}
                    >
                      {m.detail}
                    </p>
                  </button>
                ))}
              </div>

              <div className="pt-4 flex items-center gap-4 flex-wrap">
                <Link href="/projects" className="u-btn--1">
                  <span className="btn_label">
                    View Project Initiatives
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
                  href="/contact"
                  className="u-btn--3"
                  data-label="Contact Corporate Office"
                >
                  <span className="btn_label">Contact Corporate Office</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
