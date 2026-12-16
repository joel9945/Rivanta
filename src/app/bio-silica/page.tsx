import React from "react";
import Image from "next/image";
import Link from "next/link";
import SubpageHero from "@/components/SubpageHero";
import ProcessFlowShowcase, {
  type ProcessStage,
} from "@/components/bio-silica/ProcessFlowShowcase";
import "./bio-silica.css";

const ORIGIN_PILLARS = [
  {
    number: "01",
    title: "Raw Material",
    description:
      "Rice husk naturally contains biogenic silica, providing a steady regional raw material stream sourced from established paddy milling networks.",
  },
  {
    number: "02",
    title: "Material Processing",
    description:
      "Ash recovered from rice husk undergoes alkaline extraction, filtration, and controlled precipitation to yield uniform amorphous silica powder.",
  },
  {
    number: "03",
    title: "Industrial Applications",
    description:
      "The finished powder serves reinforcing and functional roles across tyre compounding, rubber goods, industrial coatings, and specialty products.",
  },
];

const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    title: "Rice Husk",
    summary: "Feedstock collection, screening, and moisture grading.",
    detail:
      "Rice husk sourced from regional milling operations is screened and moisture-graded to maintain consistent feedstock input.",
    image: "/Golden Rice Husk Texture.png",
    alt: "Rice husk agricultural feedstock",
    meta: "Feedstock Preparation",
  },
  {
    step: "02",
    title: "Thermal Recovery",
    summary: "Controlled thermal processing yielding amorphous silica ash.",
    detail:
      "Controlled thermal conversion recovers process energy while separating silica-rich rice husk ash for chemical extraction.",
    image: "/images/bio-silica/process-recovery.jpg",
    alt: "Stainless steel biomass thermal recovery reactor vessel",
    meta: "Thermal Processing",
  },
  {
    step: "03",
    title: "Purification",
    summary: "Alkaline extraction and multi-stage filtration.",
    detail:
      "Silica is extracted into an alkaline silicate solution and passed through multi-stage filtration columns to remove trace impurities.",
    image: "/images/bio-silica/process-purification.jpg",
    alt: "Stainless steel chemical purification and filtration columns",
    meta: "Chemical Purification",
  },
  {
    step: "04",
    title: "Precipitated Silica",
    summary: "Controlled precipitation, washing, and drying.",
    detail:
      "Controlled acid precipitation, washing, and drying produce amorphous white silica suited for industrial compounding.",
    image: "/White Powder in Glass Petri Dish.png",
    alt: "Purified white precipitated silica powder",
    meta: "Material Synthesis",
  },
  {
    step: "05",
    title: "Bulk Dispatch",
    summary: "Quality checks and bulk dispatch to industrial buyers.",
    detail:
      "Processed batches are checked for moisture and physical uniformity before packaging and bulk dispatch to manufacturing partners.",
    image: "/images/Silica Processing Tower at Sunset.png",
    alt: "Industrial silica processing facility and storage infrastructure",
    meta: "Quality & Logistics",
  },
];

const APPLICATION_CARDS = [
  {
    title: "Tyres & Rubber",
    description:
      "Reinforcing silica filler evaluated for passenger and commercial tyre tread compounds to support wet grip, wear resistance, and compound durability.",
    image: "/images/bio-silica/app-tyres-rubber.jpg",
    alt: "Automotive tyre tread rubber reinforced with precipitated silica",
    spanClass: "lg:col-span-7",
  },
  {
    title: "Coatings",
    description:
      "Used as a flatting and rheology additive in architectural paints and protective industrial coatings to control viscosity and surface finish.",
    image: "/images/bio-silica/app-coatings.jpg",
    alt: "Smooth architectural coating applied with paint roller",
    spanClass: "lg:col-span-5",
  },
  {
    title: "Specialty Products",
    description:
      "Serves as an anti-caking, carrier, and thickening agent across industrial sealants, adhesives, and chemical processing products.",
    image: "/images/bio-silica/app-specialty-products.jpg",
    alt: "Specialty industrial sealant formulated with precipitated silica",
    spanClass: "lg:col-span-5",
  },
  {
    title: "Advanced Industrial Materials",
    description:
      "Supports heavy industrial rubber components, cementitious additives, and ongoing evaluation for silica-derived silicon materials used in solar and electronics.",
    image: "/images/bio-silica/app-advanced-materials.jpg",
    alt: "Vulcanised rubber and industrial composite materials",
    spanClass: "lg:col-span-7",
  },
];

export default function BioSilicaPage() {
  return (
    <div className="bio-silica-page">
      {/* Framed Canvas Hero */}
      <SubpageHero
        badge=""
        telemetryTag=""
        refined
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
        secondaryCtaText="Product Enquiry"
        secondaryCtaHref="/contact"
      />

      {/* Product Introduction */}
      <section className="py-12 sm:py-16 md:py-24 lg:py-28 bg-[#f6f8f6]">
        <div className="u-container u-container--1 u-container--pad">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-y-14 lg:gap-x-10 items-center">
            {/* Left Narrative Copy */}
            <div className="lg:col-span-5">
              <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl lg:text-[3.1rem] tracking-tight leading-[1.1] text-[#13271e] reveal-up">
                Industrial precipitated silica from rice husk.
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#13271e]/85 font-normal mt-5 leading-[1.7] max-w-[44ch] reveal-up delay-150">
                Rice husk provides a dependable non-mineral source of amorphous silica. Through controlled thermal recovery, purification, and precipitation, this agricultural by-product is processed into precipitated silica for domestic industrial manufacturing.
              </p>
            </div>

            {/* Right Diagonal Split Visuals */}
            <div className="lg:col-span-7 relative w-full reveal-up delay-150">
              <div className="relative w-full h-[220px] sm:h-[280px] lg:h-[310px] xl:h-[340px] rounded-xl lg:rounded-2xl overflow-hidden [--diag:48px] sm:[--diag:64px] lg:[--diag:80px] [--gap:8px] lg:[--gap:12px]">
                <div
                  className="absolute inset-y-0 left-0 overflow-hidden"
                  style={{
                    width: "calc(46% + var(--diag) / 2)",
                    clipPath:
                      "polygon(0 0, 100% 0, calc(100% - var(--diag)) 100%, 0 100%)",
                  }}
                >
                  <Image
                    src="/Golden Rice Husk Texture.png"
                    alt="Rice husk agricultural residue raw material"
                    fill
                    sizes="(max-width: 1024px) 52vw, 32vw"
                    className="object-cover object-center"
                  />
                </div>
                <div
                  className="absolute inset-y-0 right-0 overflow-hidden"
                  style={{
                    left: "calc(46% - var(--diag) / 2 + var(--gap))",
                    clipPath:
                      "polygon(var(--diag) 0, 100% 0, 100% 100%, 0 100%)",
                  }}
                >
                  <Image
                    src="/White Powder in Glass Petri Dish.png"
                    alt="Precipitated silica white powder in glass petri dish"
                    fill
                    sizes="(max-width: 1024px) 58vw, 38vw"
                    className="object-cover object-[56%_52%]"
                  />
                </div>
              </div>
            </div>

            {/* Three Numbered Pillars */}
            <div className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 pt-8 border-t border-[#13271e]/10 reveal-up delay-200">
              {ORIGIN_PILLARS.map((pillar) => (
                <div key={pillar.number} className="space-y-2">
                  <span className="block font-sans text-xl sm:text-2xl font-medium tracking-tight text-[#e06425] leading-none">
                    {pillar.number}
                  </span>
                  <h3 className="font-sans font-medium text-lg xl:text-xl tracking-tight normal-case text-[#13271e] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-[13px] xl:text-sm text-[#13271e]/85 font-normal leading-relaxed max-w-[36ch]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Process Section */}
      <ProcessFlowShowcase stages={PROCESS_STAGES} />

      {/* Applications Section */}
      <section id="applications" className="py-14 sm:py-20 md:py-24 lg:py-28 bg-[#eceee9] scroll-mt-24">
        <div className="u-container u-container--1 u-container--pad">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div className="max-w-2xl">
              <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.1] text-[#13271e] reveal-up">
                Applications
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#13271e]/85 font-normal mt-4 leading-relaxed reveal-up delay-100">
                Amorphous precipitated silica prepared for domestic manufacturing across elastomer compounding, coatings, and specialty industrial products.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center self-start lg:self-end px-5 py-3 rounded-xl bg-[#132c21] text-white font-mono text-xs uppercase tracking-wider hover:bg-[#1b3d2e] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e06425]"
            >
              Product Enquiry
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#08150f]/88 via-[#08150f]/35 to-transparent pointer-events-none" />
                <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8">
                  <h3 className="font-sans font-medium text-2xl sm:text-[1.7rem] tracking-tight normal-case text-white leading-tight mb-2.5">
                    {card.title}
                  </h3>
                  <p className="font-sans text-sm text-white/85 font-light leading-relaxed max-w-[46ch]">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
