"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface ShowcaseSlide {
  step: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  alt: string;
  meta: string;
}

interface ShowcaseCarouselProps {
  heading: string;
  subheading: string;
  ariaLabel: string;
  items: ShowcaseSlide[];
}

/**
 * Centered peeking-card carousel matching the main Rivanta homepage showcase theme.
 */
export default function ShowcaseCarousel({
  heading,
  subheading,
  ariaLabel,
  items,
}: ShowcaseCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const count = items.length;
  const current = items[activeIndex] ?? items[0];

  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % count);

  useEffect(() => {
    if (count <= 1 || isHovered || isFocused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((prev) => (prev + 1) % count);
      }
    }, 5000);

    return () => window.clearInterval(timer);
  }, [count, isHovered, isFocused, activeIndex]);

  // Clone wrap-around neighbors so adjacent dark cards peek symmetrically on left and right
  const slides = [
    { item: items[count - 1], itemIndex: count - 1, key: `clone-prev-${items[count - 1].step}` },
    ...items.map((item, idx) => ({ item, itemIndex: idx, key: item.step })),
    { item: items[0], itemIndex: 0, key: `clone-next-${items[0].step}` },
  ];
  const trackIndex = activeIndex + 1;

  return (
    <section
      aria-labelledby="showcase-carousel-title"
      className="relative w-full overflow-hidden bg-[#0a0c0b] py-14 sm:py-20 lg:py-24 text-white"
    >
      {/* Blurred Atmospheric Backdrop matching active slide photography */}
      <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {items.map((item, idx) => (
          <Image
            key={item.step}
            src={item.image}
            alt=""
            fill
            sizes="100vw"
            priority={idx === 0}
            className={`object-cover object-center scale-110 blur-[22px] brightness-[0.38] contrast-110 transition-opacity duration-700 ease-out ${
              idx === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/75" />
      </div>

      {/* Main Carousel Stage */}
      <div
        className="relative z-10 w-full flex flex-col"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={() => setIsFocused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsFocused(false);
          }
        }}
      >
        <div className="u-container u-container--1 u-container--pad text-center mb-8 sm:mb-11">
          <h2
            id="showcase-carousel-title"
            className="font-sans font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] tracking-tight leading-[1.15] text-white"
          >
            {heading}
          </h2>
          <p className="font-sans text-sm sm:text-base text-white/75 font-light max-w-2xl mx-auto mt-3 leading-relaxed">
            {subheading}
          </p>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={ariaLabel}
          className="rivanta-showcase-carousel relative w-full"
          style={{ "--track-index": trackIndex } as React.CSSProperties}
        >
          <div className="w-full overflow-hidden py-2">
            <ul className="rivanta-showcase-track m-0 p-0 list-none">
              {slides.map(({ item, itemIndex, key }, idx) => {
                const isCenter = idx === trackIndex;
                return (
                  <li
                    key={key}
                    style={{ width: "var(--slide-w)" }}
                    className="shrink-0 min-w-0"
                  >
                    <article
                      onClick={() => {
                        if (!isCenter) setActiveIndex(itemIndex);
                      }}
                      className={`grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-[380px] sm:min-h-[400px] lg:min-h-[420px] overflow-hidden shadow-2xl transition-all duration-300 ${
                        isCenter
                          ? "bg-white text-[#13271e]"
                          : "bg-[#151817]/95 text-white/80 opacity-65 hover:opacity-90 cursor-pointer"
                      }`}
                    >
                      {/* Copy Half (Left) */}
                      <div className="flex flex-col justify-between items-start p-6 sm:p-8 lg:p-10 order-2 md:order-1 min-h-0">
                        <div className="w-full">
                          <p
                            className={`font-mono text-xs tracking-wider uppercase font-semibold ${
                              isCenter ? "text-[#d46012]" : "text-white/45"
                            }`}
                          >
                            {item.step} / 0{count}
                          </p>
                          <h3
                            className={`font-sans font-semibold text-xl sm:text-2xl tracking-tight uppercase mt-5 leading-tight ${
                              isCenter ? "text-[#13271e]" : "text-white"
                            }`}
                          >
                            {item.title}
                          </h3>
                          <p
                            className={`font-sans text-sm sm:text-[15px] font-medium mt-3 leading-snug ${
                              isCenter ? "text-[#13271e]/90" : "text-white/80"
                            }`}
                          >
                            {item.summary}
                          </p>
                          <p
                            className={`font-sans text-sm leading-[1.6] mt-3 ${
                              isCenter ? "text-[#13271e]/75" : "text-white/65"
                            }`}
                          >
                            {item.detail}
                          </p>
                        </div>

                        <div
                          className={`w-full pt-4 mt-auto border-t ${
                            isCenter ? "border-[#13271e]/10" : "border-white/10"
                          }`}
                        >
                          <p
                            className={`font-sans text-sm font-medium ${
                              isCenter ? "text-[#13271e]/75" : "text-white/75"
                            }`}
                          >
                            {item.meta}
                          </p>
                        </div>
                      </div>

                      {/* Clean Unobstructed Photograph Half (Right) */}
                      <div className="relative min-h-[220px] sm:min-h-[260px] md:min-h-full overflow-hidden order-1 md:order-2 bg-[#101412]">
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          sizes="(max-width: 768px) 92vw, 450px"
                          className="object-cover object-center"
                        />
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Circular Warm Orange Prev / Next Arrows straddling active card on md+ */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous highlight"
            style={{ left: "calc(50% - var(--slide-w) / 2 - 18px)" }}
            className="hidden md:flex absolute top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#e87a24] hover:bg-[#f28c38] text-[#111111] items-center justify-center shadow-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={2.25} />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next highlight"
            style={{ right: "calc(50% - var(--slide-w) / 2 - 18px)" }}
            className="hidden md:flex absolute top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#e87a24] hover:bg-[#f28c38] text-[#111111] items-center justify-center shadow-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={2.25} />
          </button>
        </div>

        {/* Bottom Centered Dot Bar + Mobile Prev/Next Controls */}
        <div className="mt-7 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous highlight"
            className="md:hidden w-9 h-9 rounded-full bg-[#e87a24] hover:bg-[#f28c38] text-[#111111] flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={2.25} />
          </button>

          <div
            role="tablist"
            aria-label="Highlight slide selector"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-black/60 border border-white/10"
          >
            {items.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`${item.step} ${item.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "w-5 bg-[#e87a24]"
                      : "w-2 bg-white/30 hover:bg-white/60"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next highlight"
            className="md:hidden w-9 h-9 rounded-full bg-[#e87a24] hover:bg-[#f28c38] text-[#111111] flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={2.25} />
          </button>
        </div>

        <p className="sr-only" aria-live="polite">
          Item {current.step} of 0{count}: {current.title}
        </p>
      </div>
    </section>
  );
}
