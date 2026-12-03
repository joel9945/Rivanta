import React from "react";
import Image from "next/image";
import SubpageHero from "@/components/SubpageHero";
import MarqueeText from "@/components/MarqueeText";
import { ArrowRight } from "lucide-react";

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

const PROCESS_STAGES = [
  {
    label: "Rice Husk /\nBiomass",
    image: "/Golden Rice Husk Texture.png",
    alt: "Rice husk agricultural biomass feedstock",
  },
  {
    label: "Recovery",
    image: "/images/bio-silica/process-recovery.jpg",
    alt: "Stainless steel biomass thermal recovery vessel",
  },
  {
    label: "Purification",
    image: "/images/bio-silica/process-purification.jpg",
    alt: "Industrial chemical purification and filtration columns",
  },
  {
    label: "Precipitated\nSilica",
    image: "/White Powder in Glass Petri Dish.png",
    alt: "Purified white precipitated silica powder",
  },
  {
    label: "Industrial Use",
    image: "/images/bio-silica/app-tyres-rubber.jpg",
    alt: "Reinforced automotive tyre rubber industrial use",
  },
];

const APPLICATION_CARDS = [
  {
    title: "Tyres & Rubber",
    image: "/images/bio-silica/app-tyres-rubber.jpg",
    alt: "Automotive tyre tread rubber reinforced with precipitated silica",
  },
  {
    title: "Coatings",
    image: "/images/bio-silica/app-coatings.jpg",
    alt: "Smooth architectural coating applied with paint roller",
  },
  {
    title: "Specialty Products",
    image: "/images/bio-silica/app-specialty-products.jpg",
    alt: "Specialty industrial sealant formulated with precipitated silica",
  },
  {
    title: "Advanced\nIndustrial Materials",
    image: "/images/bio-silica/app-advanced-materials.jpg",
    alt: "Advanced vulcanised rubber and engineered composite materials",
  },
];

export default function BioSilicaPage() {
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
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#f6f8f6]">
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

          {/* Row 1: From Residue to Refined Material */}
          <div className="border-b border-[#13271e]/15 py-12 sm:py-14 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-8 items-center">
              <div className="lg:col-span-3 reveal-up">
                <h2 className="font-sans font-normal text-2xl sm:text-3xl xl:text-[2.05rem] tracking-tight leading-[1.15] text-[#13271e]">
                  From Residue to Refined Material
                </h2>
                <div className="mt-3.5 mb-4 h-[3px] w-7 bg-[#e06425]" />
                <p className="font-sans text-xs sm:text-[13px] xl:text-sm text-[#13271e]/75 font-light leading-relaxed max-w-[30ch]">
                  A focused process that converts rice husk biomass into precipitated silica for industrial applications.
                </p>
              </div>

              <div className="lg:col-span-9 reveal-up delay-150">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:items-center lg:justify-between gap-4 lg:gap-1.5 [--proc-slant:24px] lg:[--proc-slant:32px]">
                  {PROCESS_STAGES.map((stage, idx) => (
                    <React.Fragment key={stage.label}>
                      <div
                        className="relative flex flex-col w-full lg:flex-1 h-[176px] sm:h-[184px] lg:h-[178px] xl:h-[192px] overflow-hidden bg-[#0f2d1f] group"
                        style={{
                          clipPath:
                            "polygon(var(--proc-slant) 0, 100% 0, calc(100% - var(--proc-slant)) 100%, 0 100%)",
                        }}
                      >
                        <div className="relative flex-1 w-full overflow-hidden">
                          <Image
                            src={stage.image}
                            alt={stage.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 18vw"
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                        </div>
                        <div className="relative z-10 min-h-[52px] bg-[#0f2d1f] px-5 py-2 flex items-center justify-center text-center">
                          <span className="font-sans text-xs xl:text-[13px] font-medium text-white leading-tight whitespace-pre-line">
                            {stage.label}
                          </span>
                        </div>
                      </div>

                      {idx < PROCESS_STAGES.length - 1 && (
                        <div
                          className="hidden lg:flex items-center justify-center shrink-0 w-4 xl:w-5 text-[#e06425]"
                          aria-hidden="true"
                        >
                          <ArrowRight className="w-4 h-4 stroke-[2.25]" />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Applications */}
          <div id="applications" className="pt-12 sm:pt-14 lg:pt-16 pb-2 scroll-mt-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-8 items-start">
              <div className="lg:col-span-3 pt-1 reveal-up">
                <h2 className="font-sans font-normal text-2xl sm:text-3xl xl:text-[2.05rem] tracking-tight leading-[1.15] text-[#13271e]">
                  Applications
                </h2>
                <div className="mt-3.5 h-[3px] w-7 bg-[#e06425]" />
              </div>

              <div className="lg:col-span-9 reveal-up delay-150">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:items-stretch gap-4 lg:gap-0 [--app-slant:24px] lg:[--app-slant:44px] lg:[--app-gap:8px]">
                  {APPLICATION_CARDS.map((card, idx) => (
                    <div
                      key={card.title}
                      className={`relative h-[176px] sm:h-[186px] lg:h-[182px] xl:h-[198px] w-full lg:flex-1 overflow-hidden group ${
                        idx > 0
                          ? "lg:ml-[calc(-1*var(--app-slant)+var(--app-gap))]"
                          : ""
                      }`}
                      style={{
                        clipPath:
                          "polygon(var(--app-slant) 0, 100% 0, calc(100% - var(--app-slant)) 100%, 0 100%)",
                      }}
                    >
                      <Image
                        src={card.image}
                        alt={card.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 22vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#08150f]/88 via-[#08150f]/32 to-transparent pointer-events-none" />
                      <div className="absolute inset-x-0 bottom-0 z-10 pl-6 pr-10 pb-4 pt-8">
                        <h3 className="font-sans font-normal text-base xl:text-[1.08rem] tracking-tight normal-case text-white leading-snug whitespace-pre-line">
                          {card.title}
                        </h3>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
