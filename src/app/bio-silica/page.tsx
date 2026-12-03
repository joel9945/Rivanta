import React from "react";
import Image from "next/image";
import Link from "next/link";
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

const PRIMARY_PROCESS_STAGES = [
  {
    step: "01",
    title: "Rice Husk / Biomass",
    detail:
      "Silica-rich rice husk sourced from regional agricultural milling chains is screened and moisture-graded to maintain consistent mineral input.",
    image: "/Golden Rice Husk Texture.png",
    alt: "Rice husk agricultural biomass feedstock",
  },
  {
    step: "02",
    title: "Thermal Recovery",
    detail:
      "Controlled thermal conversion recovers process energy while isolating amorphous rice husk ash with minimal crystalline formation.",
    image: "/images/bio-silica/process-recovery.jpg",
    alt: "Stainless steel biomass thermal recovery reactor vessel",
  },
];

const REFINING_PROCESS_STAGES = [
  {
    step: "03",
    title: "Purification",
    detail:
      "Alkaline extraction and multi-stage filtration columns remove metallic and trace impurities from the silicate liquor.",
    image: "/images/bio-silica/process-purification.jpg",
    alt: "Stainless steel chemical purification and filtration columns",
  },
  {
    step: "04",
    title: "Precipitated Silica",
    detail:
      "Controlled precipitation, washing, and drying tailor particle distribution, pore structure, and specific surface area.",
    image: "/White Powder in Glass Petri Dish.png",
    alt: "Purified white precipitated silica powder",
  },
  {
    step: "05",
    title: "Industrial Supply",
    detail:
      "Verified silica batches are graded for elastomer compounding, industrial coatings, specialty chemicals, and silicon R&D.",
    image: "/images/Silica Processing Tower at Sunset.png",
    alt: "Industrial silica processing facility and storage infrastructure",
  },
];

const APPLICATION_CARDS = [
  {
    title: "Tyres & Rubber",
    sector: "Elastomeric Reinforcement",
    description:
      "High-surface-area reinforcing filler formulated for lower rolling resistance, improved wet traction, and compound durability in passenger and commercial tyres.",
    image: "/images/bio-silica/app-tyres-rubber.jpg",
    alt: "Automotive tyre tread rubber reinforced with precipitated silica",
    spanClass: "lg:col-span-7",
  },
  {
    title: "Coatings",
    sector: "Surface & Rheology Control",
    description:
      "Controlled particle sizing delivering uniform matting, anti-settling stability, and viscosity performance across architectural paints and industrial resins.",
    image: "/images/bio-silica/app-coatings.jpg",
    alt: "Smooth architectural coating applied with paint roller",
    spanClass: "lg:col-span-5",
  },
  {
    title: "Specialty Products",
    sector: "Functional Formulations",
    description:
      "Clean, chemically stable thickening and carrier silica designed for industrial sealants, adhesives, and specialised chemical matrices.",
    image: "/images/bio-silica/app-specialty-products.jpg",
    alt: "Specialty industrial sealant formulated with precipitated silica",
    spanClass: "lg:col-span-5",
  },
  {
    title: "Advanced Industrial Materials",
    sector: "Composites & Silicon R&D",
    description:
      "Heavy-duty technical elastomers, pozzolanic structural additives, and domestic silica-to-silicon precursor evaluation for solar energy and electronics.",
    image: "/images/bio-silica/app-advanced-materials.jpg",
    alt: "Advanced vulcanised rubber and engineered composite materials",
    spanClass: "lg:col-span-7",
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
      <section className="py-12 sm:py-16 md:py-24 lg:py-28 bg-[#f6f8f6]">
        <div className="u-container u-container--1 u-container--pad">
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
      </section>

      {/* Process Sequence: Unboxed Editorial Photography Plates */}
      <section className="py-14 sm:py-20 md:py-24 lg:py-28 bg-white border-t border-[#13271e]/10">
        <div className="u-container u-container--1 u-container--pad">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 sm:mb-16">
            <div className="lg:col-span-6">
              <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.1] text-[#13271e] reveal-up">
                From Residue to Refined Material
              </h2>
              <div className="mt-4 h-[3px] w-10 bg-[#e06425]" />
            </div>
            <p className="lg:col-span-6 font-sans text-sm sm:text-base text-[#13271e]/75 font-light leading-relaxed max-w-[54ch] reveal-up delay-100">
              A focused five-stage thermal and chemical purification pathway converting agricultural rice husk biomass into high-purity amorphous precipitated silica.
            </p>
          </div>

          {/* Primary Feed & Recovery Plates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 pb-10 sm:pb-12 border-b border-[#13271e]/12">
            {PRIMARY_PROCESS_STAGES.map((stage) => (
              <figure key={stage.step} className="group m-0 reveal-up">
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#f0f4f1]">
                  <Image
                    src={stage.image}
                    alt={stage.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 48vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="mt-5 pt-4 border-t border-[#13271e]/12 flex items-baseline gap-4 min-w-0">
                  <span className="font-mono text-sm font-semibold text-[#e06425] shrink-0">
                    {stage.step}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-sans font-medium text-xl tracking-tight normal-case text-[#13271e] leading-snug">
                      {stage.title}
                    </h3>
                    <p className="font-sans text-sm text-[#13271e]/75 font-light leading-relaxed mt-1.5 max-w-[52ch]">
                      {stage.detail}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Purification, Silica Recovery & Dispatch Plates */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-9 pt-10 sm:pt-12">
            {REFINING_PROCESS_STAGES.map((stage) => (
              <figure key={stage.step} className="group m-0 reveal-up delay-100">
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#f0f4f1]">
                  <Image
                    src={stage.image}
                    alt={stage.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 31vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="mt-5 pt-4 border-t border-[#13271e]/12 flex items-baseline gap-3.5 min-w-0">
                  <span className="font-mono text-sm font-semibold text-[#e06425] shrink-0">
                    {stage.step}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-sans font-medium text-lg sm:text-xl tracking-tight normal-case text-[#13271e] leading-snug">
                      {stage.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-[#13271e]/75 font-light leading-relaxed mt-1.5">
                      {stage.detail}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Applications Editorial Grid */}
      <section id="applications" className="py-14 sm:py-20 md:py-24 lg:py-28 bg-[#eceee9] border-t border-[#13271e]/10 scroll-mt-24">
        <div className="u-container u-container--1 u-container--pad">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div className="max-w-2xl">
              <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.1] text-[#13271e] reveal-up">
                Applications
              </h2>
              <div className="mt-4 mb-4 h-[3px] w-10 bg-[#e06425]" />
              <p className="font-sans text-sm sm:text-base text-[#13271e]/75 font-light leading-relaxed reveal-up delay-100">
                Engineered particle morphology and high specific surface area serving critical domestic manufacturing sectors and specialty material applications.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 self-start lg:self-end px-5 py-3 rounded-xl bg-[#132c21] text-white font-mono text-xs uppercase tracking-wider hover:bg-[#1b3d2e] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e06425]"
            >
              <span>Engage Commercial Desk</span>
              <ArrowRight className="w-4 h-4 text-[#f59647]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
            {APPLICATION_CARDS.map((card) => (
              <article
                key={card.title}
                className={`${card.spanClass} relative min-h-[290px] sm:min-h-[340px] lg:min-h-[360px] rounded-2xl overflow-hidden bg-[#142a20] group reveal-up`}
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 48vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08150f]/95 via-[#08150f]/45 to-transparent pointer-events-none" />
                <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8">
                  <span className="font-sans text-xs font-medium tracking-wide text-[#f59647] mb-1.5">
                    {card.sector}
                  </span>
                  <h3 className="font-sans font-medium text-2xl sm:text-[1.7rem] tracking-tight normal-case text-white leading-tight mb-2.5">
                    {card.title}
                  </h3>
                  <p className="font-sans text-sm text-white/80 font-light leading-relaxed max-w-[46ch]">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
