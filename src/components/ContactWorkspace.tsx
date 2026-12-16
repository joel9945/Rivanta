"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";

interface EngagementDesk {
  code: string;
  label: string;
  sectorValue: string;
  summary: string;
}

const ENGAGEMENT_DESKS: EngagementDesk[] = [
  {
    code: "01",
    label: "Precipitated Silica",
    sectorValue: "Precipitated Silica",
    summary:
      "Tyre compounding, industrial rubber, coatings, and material specification evaluations.",
  },
  {
    code: "02",
    label: "EDSP / EOCM (Renewable Gas)",
    sectorValue: "EDSP / EOCM (Renewable Gas)",
    summary:
      "Clean mobility fleets, industrial thermal supply, and prospective off-take dialogue.",
  },
  {
    code: "03",
    label: "Sustainable Aviation Fuel",
    sectorValue: "Sustainable Aviation Fuels (SAF)",
    summary:
      "Technology licensors, refinery infrastructure collaboration, and strategic feasibility reviews.",
  },
  {
    code: "04",
    label: "Feedstock Sourcing & Logistics",
    sectorValue: "Feedstock Sourcing & Logistics",
    summary:
      "Regional paddy millers, FPOs, and agricultural residue supply-chain coordination.",
  },
  {
    code: "05",
    label: "Strategic Partnerships & Development",
    sectorValue: "Strategic Partnerships & Development",
    summary:
      "Institutional alliances, project engineering, and general corporate correspondence.",
  },
];

/**
 * High-contrast dark-forest corporate engagement router paired with the direct inquiry panel.
 */
export default function ContactWorkspace() {
  const [activeSector, setActiveSector] = useState<string>("Precipitated Silica");

  const activeDesk =
    ENGAGEMENT_DESKS.find((d) => d.sectorValue === activeSector) ??
    ({
      code: "00",
      label: activeSector,
      sectorValue: activeSector,
      summary: "Direct corporate desk submission.",
    } as EngagementDesk);

  return (
    <section
      id="inquiry-desk"
      className="py-16 sm:py-20 md:py-24 lg:py-28 bg-[#0e2219] text-white scroll-mt-24"
    >
      <div className="u-container u-container--1 u-container--pad">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Executive Routing Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#f9a65c] block mb-3">
                Direct Desk Routing
              </span>
              <h2 className="font-sans font-normal text-3xl sm:text-4xl lg:text-[2.65rem] tracking-tight leading-[1.08] text-white">
                Route Your Enquiry to the Relevant Desk.
              </h2>
              <p className="font-sans text-sm sm:text-[15px] text-white/75 font-normal mt-4 leading-relaxed max-w-[44ch]">
                Select a business line below to configure the corporate submission
                desk. All correspondence is reviewed by Rivanta&apos;s Bhopal office.
              </p>
            </div>

            <div
              role="group"
              aria-label="Select business engagement vertical"
              className="border-t border-white/15 divide-y divide-white/12"
            >
              {ENGAGEMENT_DESKS.map((desk) => {
                const isSelected = activeSector === desk.sectorValue;
                return (
                  <button
                    key={desk.sectorValue}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveSector(desk.sectorValue)}
                    className={`w-full text-left py-4 sm:py-4.5 px-4 transition-colors duration-200 flex items-start justify-between gap-4 cursor-pointer border-l-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a65c] ${
                      isSelected
                        ? "border-l-[#e06425] bg-white/[0.06]"
                        : "border-l-transparent hover:bg-white/[0.03]"
                    }`}
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span
                        className={`font-mono text-xs pt-0.5 tabular-nums shrink-0 ${
                          isSelected ? "text-[#f9a65c]" : "text-white/45"
                        }`}
                      >
                        {desk.code}
                      </span>
                      <div className="min-w-0">
                        <span
                          className={`block font-sans text-base font-medium tracking-tight ${
                            isSelected ? "text-white" : "text-white/85"
                          }`}
                        >
                          {desk.label}
                        </span>
                        <span className="block font-sans text-xs text-white/60 mt-1 leading-relaxed">
                          {desk.summary}
                        </span>
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 mt-1 transition-transform duration-200 ${
                        isSelected
                          ? "text-[#f9a65c] translate-x-0.5"
                          : "text-white/30"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Quiet direct telephone/email escalation summary */}
            <div className="pt-2 border-t border-white/15 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-white/70">
              <a
                href="tel:+917554270755"
                className="hover:text-[#f9a65c] transition-colors"
              >
                0755 427 0755
              </a>
              <span className="text-white/25">/</span>
              <a
                href="tel:+919893013735"
                className="hover:text-[#f9a65c] transition-colors"
              >
                +91 98930 13735
              </a>
              <span className="text-white/25">/</span>
              <a
                href="mailto:info@rivantagreen.com"
                className="hover:text-[#f9a65c] transition-colors"
              >
                info@rivantagreen.com
              </a>
            </div>
          </div>

          {/* Right High-Contrast Architectural Paper Submission Panel */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-10 lg:p-12 rounded-2xl bg-[#f8f9f7] text-[#13271e]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-7 border-b border-[#13271e]/12">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#e06425] block mb-1.5">
                    Corporate Submission Panel
                  </span>
                  <h3 className="font-sans font-normal text-2xl sm:text-3xl tracking-tight text-[#13271e]">
                    {activeDesk.label}
                  </h3>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#13271e]/55 shrink-0">
                  Bhopal Corporate Office
                </span>
              </div>

              <ContactForm
                selectedSector={activeSector}
                onSectorChange={setActiveSector}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
