import React from "react";
import Image from "next/image";
import Link from "next/link";
import SubpageHero from "@/components/SubpageHero";
import ShowcaseCarousel, { type ShowcaseSlide } from "@/components/ShowcaseCarousel";
import "@/styles/refined-subpage.css";

export interface BusinessPillar {
  number: string;
  title: string;
  description: string;
}

export interface ApplicationCardItem {
  title: string;
  description: string;
  image: string;
  alt: string;
  spanClass: string;
}

export interface BusinessPageConfig {
  hero: {
    title: string;
    highlightedText: string;
    description: string;
    imageSrc: string;
    breadcrumbLabel: string;
    primaryCtaText: string;
    secondaryCtaText: string;
    secondaryCtaHref?: string;
  };
  intro: {
    heading: string;
    description: string;
    leftImage: {
      src: string;
      alt: string;
    };
    rightImage: {
      src: string;
      alt: string;
      objectPositionClass?: string;
    };
    pillars: BusinessPillar[];
  };
  showcase: {
    heading: string;
    subheading: string;
    ariaLabel: string;
    items: ShowcaseSlide[];
  };
  applications: {
    heading: string;
    description: string;
    ctaLabel: string;
    ctaHref?: string;
    cards: ApplicationCardItem[];
  };
}

/**
 * Shared corporate page layout for Rivanta's core industrial business verticals.
 */
export default function BusinessPageTemplate({ config }: { config: BusinessPageConfig }) {
  const { hero, intro, showcase, applications } = config;

  return (
    <div className="refined-subpage-page">
      {/* Framed Canvas Hero */}
      <SubpageHero
        badge=""
        telemetryTag=""
        refined
        title={hero.title}
        highlightedText={hero.highlightedText}
        description={hero.description}
        imageSrc={hero.imageSrc}
        breadcrumbs={[
          { label: "Our Businesses", href: "/#businesses" },
          { label: hero.breadcrumbLabel },
        ]}
        primaryCtaText={hero.primaryCtaText}
        primaryCtaHref="#applications"
        secondaryCtaText={hero.secondaryCtaText}
        secondaryCtaHref={hero.secondaryCtaHref ?? "/contact"}
      />

      {/* Product / Vertical Introduction */}
      <section className="py-12 sm:py-16 md:py-24 lg:py-28 bg-[#f6f8f6]">
        <div className="u-container u-container--1 u-container--pad">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-y-14 lg:gap-x-10 items-center">
            {/* Left Narrative Copy */}
            <div className="lg:col-span-5">
              <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl lg:text-[3.1rem] tracking-tight leading-[1.1] text-[#13271e] reveal-up">
                {intro.heading}
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#13271e]/85 font-normal mt-5 leading-[1.7] max-w-[44ch] reveal-up delay-150">
                {intro.description}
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
                    src={intro.leftImage.src}
                    alt={intro.leftImage.alt}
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
                    src={intro.rightImage.src}
                    alt={intro.rightImage.alt}
                    fill
                    sizes="(max-width: 1024px) 58vw, 38vw"
                    className={`object-cover ${intro.rightImage.objectPositionClass ?? "object-center"}`}
                  />
                </div>
              </div>
            </div>

            {/* Three Numbered Pillars */}
            <div className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 pt-8 border-t border-[#13271e]/10 reveal-up delay-200">
              {intro.pillars.map((pillar) => (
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

      {/* Website-Themed Showcase Carousel */}
      <ShowcaseCarousel
        heading={showcase.heading}
        subheading={showcase.subheading}
        ariaLabel={showcase.ariaLabel}
        items={showcase.items}
      />

      {/* Applications / Market Alignment Section */}
      <section id="applications" className="py-14 sm:py-20 md:py-24 lg:py-28 bg-[#eceee9] scroll-mt-24">
        <div className="u-container u-container--1 u-container--pad">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div className="max-w-2xl">
              <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.1] text-[#13271e] reveal-up">
                {applications.heading}
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#13271e]/85 font-normal mt-4 leading-relaxed reveal-up delay-100">
                {applications.description}
              </p>
            </div>

            <Link
              href={applications.ctaHref ?? "/contact"}
              className="inline-flex items-center justify-center self-start lg:self-end px-5 py-3 rounded-xl bg-[#132c21] text-white font-mono text-xs uppercase tracking-wider hover:bg-[#1b3d2e] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e06425]"
            >
              {applications.ctaLabel}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
            {applications.cards.map((card) => (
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
