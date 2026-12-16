"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  alt: string;
  meta?: string;
}

interface ProcessFlowShowcaseProps {
  stages: ProcessStage[];
}

export default function ProcessFlowShowcase({ stages }: ProcessFlowShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const count = stages.length;
  const current = stages[activeIndex] ?? stages[0];

  const prevStage = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const nextStage = () => setActiveIndex((prev) => (prev + 1) % count);

  // Add wrap-around clones on both ends so left and right dark adjacent cards peek symmetrically
  const slides = [
    { stage: stages[count - 1], stageIndex: count - 1, key: `clone-prev-${stages[count - 1].step}` },
    ...stages.map((stage, idx) => ({ stage, stageIndex: idx, key: stage.step })),
    { stage: stages[0], stageIndex: 0, key: `clone-next-${stages[0].step}` },
  ];
  const trackIndex = activeIndex + 1;

  return (
    <section
      aria-labelledby="process-flow-title"
      className="relative w-full overflow-hidden bg-[#0a0c0b] py-14 sm:py-20 lg:py-24 text-white"
    >
      {/* Blurred Atmospheric Stage Backdrop matching active stage photograph */}
      <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {stages.map((stage, idx) => (
          <Image
            key={stage.step}
            src={stage.image}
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

      {/* Main Content Container */}
      <div className="relative z-10 w-full flex flex-col">
        {/* Centered Header matching Website Showcase Theme */}
        <div className="u-container u-container--1 u-container--pad text-center mb-8 sm:mb-11">
          <h2
            id="process-flow-title"
            className="font-sans font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] tracking-tight leading-[1.15] text-white"
          >
            From Rice Husk to Precipitated Silica
          </h2>
          <p className="font-sans text-sm sm:text-base text-white/75 font-light max-w-2xl mx-auto mt-3 leading-relaxed">
            Five controlled production stages converting agricultural rice husk into industrial-grade precipitated silica for domestic manufacturing.
          </p>
        </div>

        {/* Centered Horizontal Peeking Carousel Stage */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Precipitated silica production process stages"
          className="bio-silica-process-carousel relative w-full"
          style={{ "--track-index": trackIndex } as React.CSSProperties}
        >
          <div className="w-full overflow-hidden py-2">
            <ul className="bio-silica-process-track m-0 p-0 list-none">
              {slides.map(({ stage, stageIndex, key }, idx) => {
                const isCenter = idx === trackIndex;
                return (
                  <li
                    key={key}
                    style={{ width: "var(--slide-w)" }}
                    className="shrink-0 min-w-0"
                  >
                    <article
                      onClick={() => {
                        if (!isCenter) setActiveIndex(stageIndex);
                      }}
                      className={`grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-[430px] sm:min-h-[450px] lg:min-h-[475px] overflow-hidden shadow-2xl transition-all duration-300 ${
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
                            {stage.step} / 0{count}
                          </p>
                          <h3
                            className={`font-sans font-semibold text-xl sm:text-2xl tracking-tight uppercase mt-5 leading-tight ${
                              isCenter ? "text-[#13271e]" : "text-white"
                            }`}
                          >
                            {stage.title}
                          </h3>
                          <p
                            className={`font-sans text-sm sm:text-[15px] font-medium mt-3 leading-snug ${
                              isCenter ? "text-[#13271e]/90" : "text-white/80"
                            }`}
                          >
                            {stage.summary}
                          </p>
                          <p
                            className={`font-sans text-sm leading-[1.6] mt-3 ${
                              isCenter ? "text-[#13271e]/75" : "text-white/65"
                            }`}
                          >
                            {stage.detail}
                          </p>
                        </div>

                        <div className="w-full pt-6 mt-auto">
                          <p
                            className={`font-sans text-sm font-bold italic ${
                              isCenter ? "text-[#13271e]" : "text-white/85"
                            }`}
                          >
                            {stage.meta ?? "Process Route"}
                          </p>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (isCenter) {
                                nextStage();
                              } else {
                                setActiveIndex(stageIndex);
                              }
                            }}
                            className="mt-3 w-full sm:w-auto min-w-[168px] inline-flex items-center justify-center bg-[#f28c38] hover:bg-[#e07926] text-[#111111] font-sans text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-sm transition-colors cursor-pointer"
                          >
                            {isCenter
                              ? `Next: ${stages[(stageIndex + 1) % count].title}`
                              : `View ${stage.title}`}
                          </button>
                        </div>
                      </div>

                      {/* Clean Unobstructed Photograph Half (Right) */}
                      <div className="relative min-h-[220px] sm:min-h-[260px] md:min-h-full overflow-hidden order-1 md:order-2 bg-[#101412]">
                        <Image
                          src={stage.image}
                          alt={stage.alt}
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
            onClick={prevStage}
            aria-label="Previous process stage"
            style={{ left: "calc(50% - var(--slide-w) / 2 - 18px)" }}
            className="hidden md:flex absolute top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#e87a24] hover:bg-[#f28c38] text-[#111111] items-center justify-center shadow-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={2.25} />
          </button>
          <button
            type="button"
            onClick={nextStage}
            aria-label="Next process stage"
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
            onClick={prevStage}
            aria-label="Previous process stage"
            className="md:hidden w-9 h-9 rounded-full bg-[#e87a24] hover:bg-[#f28c38] text-[#111111] flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={2.25} />
          </button>

          <div
            role="tablist"
            aria-label="Process stage selector"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-black/60 border border-white/10"
          >
            {stages.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`${stage.step} ${stage.title}`}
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
            onClick={nextStage}
            aria-label="Next process stage"
            className="md:hidden w-9 h-9 rounded-full bg-[#e87a24] hover:bg-[#f28c38] text-[#111111] flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={2.25} />
          </button>
        </div>

        {/* Screen-reader live stage announcement */}
        <p className="sr-only" aria-live="polite">
          Stage {current.step} of 0{count}: {current.title}
        </p>
      </div>
    </section>
  );
}
