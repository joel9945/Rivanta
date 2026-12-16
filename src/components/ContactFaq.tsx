"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  q: string;
  a: string;
}

/**
 * Hairline accordion list for /contact common inquiries.
 */
export default function ContactFaq({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-t border-[#13271e]/15 divide-y divide-[#13271e]/15 max-w-4xl">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.q} className="py-2">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full py-4 sm:py-5 text-left flex items-center justify-between gap-6 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e06425] rounded-sm"
            >
              <span className="font-sans font-medium text-base sm:text-lg text-[#13271e] group-hover:text-[#e06425] transition-colors">
                {faq.q}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#13271e]/60 shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#e06425]" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="pb-5 pr-8 text-sm sm:text-[15px] font-sans text-[#13271e]/75 font-normal leading-relaxed">
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
