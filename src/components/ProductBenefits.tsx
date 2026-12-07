"use client";

import React from "react";
import { Sparkles, Scale, Droplets, HeartHandshake, Smile, ShieldCheck } from "lucide-react";
import { flagshipProduct } from "@/data/products";

export default function ProductBenefits() {
  const iconMap: Record<string, React.ReactNode> = {
    "01": <Sparkles className="w-5 h-5 stroke-[1.4]" />,
    "02": <Scale className="w-5 h-5 stroke-[1.4]" />,
    "03": <Droplets className="w-5 h-5 stroke-[1.4]" />,
    "04": <HeartHandshake className="w-5 h-5 stroke-[1.4]" />,
    "05": <Smile className="w-5 h-5 stroke-[1.4]" />,
    "06": <ShieldCheck className="w-5 h-5 stroke-[1.4]" />,
  };

  const allBenefits = [
    ...flagshipProduct.benefits,
    {
      number: "06",
      title: "DERMATOLOGICALLY TESTED",
      description: "Gentle botanical balance crafted for Indian skin types.",
    },
  ];

  return (
    <section
      id="benefits"
      className="py-20 sm:py-28 bg-[#FEF7FB] text-[#2A1018] border-b border-[#FDEAF3] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18 space-y-4">
          <div className="inline-flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-[#581527]" />
            <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#581527] font-semibold">
              OUR INTENTION
            </span>
            <span className="w-8 h-[1px] bg-[#581527]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl tracking-tight text-[#581527] leading-[1.08]">
            THE BEAUTY OF
            <span className="block italic font-light text-[#8A304C]">
              THOUGHTFUL CARE.
            </span>
          </h2>

          <p className="font-sans text-sm sm:text-base text-[#2A1018]/75 font-light max-w-xl mx-auto leading-relaxed pt-1">
            Six pillars of gentle, targeted nourishment for radiance, barrier strength, and lasting skin confidence.
          </p>
        </div>

        {/* Balanced 3x2 Editorial Benefit Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {allBenefits.map((benefit) => (
            <div
              key={benefit.number}
              className="relative p-7 sm:p-9 bg-[#FFFFFF] border border-[#F4CEDF]/80 rounded-2xl transition-all duration-400 hover-lift hover:border-[#581527]/50 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-5 mb-5 border-b border-[#FDEAF3] group-hover:border-[#581527]/20 transition-colors">
                  <span className="font-serif text-2xl font-light text-[#8A304C] group-hover:text-[#581527] transition-colors">
                    {benefit.number}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-[#FEF7FB] text-[#581527] flex items-center justify-center group-hover:bg-[#581527] group-hover:text-[#FEF7FB] transition-colors duration-300">
                    {iconMap[benefit.number] || <Sparkles className="w-5 h-5 stroke-[1.4]" />}
                  </div>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl text-[#581527] tracking-tight mb-2.5">
                  {benefit.title}
                </h3>

                <p className="font-sans text-xs sm:text-sm text-[#2A1018]/75 font-light leading-relaxed">
                  {benefit.description}
                </p>
              </div>

              <div className="mt-7 pt-4 border-t border-transparent group-hover:border-[#FDEAF3] transition-colors flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase font-sans text-[#8A304C]">
                <span className="w-2.5 h-[1px] bg-[#AE3E64]" />
                <span>THE ART OF SKINCARE</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
