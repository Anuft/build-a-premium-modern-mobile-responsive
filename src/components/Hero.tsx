"use client";

import React from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, Sparkles, Star, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";
import { siteConfig } from "@/data/siteConfig";
import { useLivePrice } from "@/hooks/useLivePrice";

export default function Hero() {
  const { price, inStock } = useLivePrice();

  const whatsappHref = `https://wa.me/91${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    inStock
      ? `Hello Rugby White! 🌿 I would like to order the Rugby White Night Cream 35g (₹${price}). Please confirm details!`
      : "Hello Rugby White! 🌿 Please notify me when the Rugby White Night Cream is back in stock."
  )}`;

  return (
    <section className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center overflow-hidden bg-[#3F0E1B] text-[#FEF7FB] pt-28 sm:pt-32 pb-16 sm:pb-20">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(174,62,100,0.24),transparent_55%),linear-gradient(180deg,#3F0E1B_0%,#4F1223_55%,#360B17_100%)]" />
        <div className="absolute -top-24 -left-24 w-[420px] h-[420px] bg-[#AE3E64]/15 rounded-full blur-[130px]" />
        <div className="absolute bottom-0 right-1/4 w-[520px] h-[520px] bg-[#EA90B5]/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Typography */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5 sm:space-y-7 text-center lg:text-left order-2 lg:order-1">
            {/* Eyebrow & Live Rating Pill */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-7 h-[1px] bg-[#EA90B5]" />
                <span className="text-[11px] font-sans tracking-[0.32em] uppercase text-[#EA90B5] font-semibold">
                  SIGNATURE NIGHT RITUAL
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF7FB]/10 border border-[#EA90B5]/30 text-[11px] font-sans text-[#FDEAF3]">
                <Star className="w-3 h-3 fill-[#EA90B5] text-[#EA90B5]" />
                <span>4.9 ★ · 328+ Reviews</span>
              </span>
            </div>

            {/* Display Headline */}
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] tracking-[-0.02em] font-medium leading-[1.02] text-[#FEF7FB]">
              GLOW THAT SPEAKS
              <span className="block italic font-light text-[#EA90B5] mt-1 sm:mt-2">
                BEFORE YOU DO.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="font-sans text-sm sm:text-base md:text-lg text-[#FDEAF3]/85 font-light max-w-xl mx-auto lg:mx-0 leading-relaxed tracking-wide">
              Formulated with Niacinamide, Green Tea &amp; Centella to visibly fade dark spots, lift sun tan, and restore glass-skin radiance while you rest.
            </p>

            {/* CTAs */}
            <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 sm:gap-4">
              {inStock ? (
                <>
                  <a
                    href="#shop"
                    className="px-8 py-4 rounded-full bg-[#FEF7FB] hover:bg-[#FDEAF3] text-[#3F0E1B] text-xs font-sans font-bold tracking-[0.2em] uppercase transition-all duration-300 text-center shadow-lg hover:shadow-xl inline-flex items-center justify-center gap-2"
                  >
                    <span>DISCOVER RITUAL · ₹{price}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white text-xs font-sans font-bold tracking-[0.18em] uppercase transition-all duration-300 text-center shadow-lg inline-flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-white" />
                    <span>ORDER ON WHATSAPP</span>
                  </a>
                </>
              ) : (
                <>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 rounded-full bg-[#FEF7FB] hover:bg-[#FDEAF3] text-[#3F0E1B] text-xs font-sans font-bold tracking-[0.18em] uppercase transition-all duration-300 text-center shadow-lg inline-flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                    <span>JOIN RESTOCK WAITLIST</span>
                  </a>
                  <a
                    href="#shop"
                    className="px-7 py-4 rounded-full border border-[#EA90B5]/60 text-[#FEF7FB] hover:bg-[#EA90B5]/15 text-xs font-sans font-semibold tracking-[0.2em] uppercase transition-all duration-300 text-center inline-flex items-center justify-center gap-2"
                  >
                    <span>EXPLORE FORMULA</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </>
              )}
              <a
                href="#face-reviews"
                className="px-6 py-4 rounded-full border border-[#FEF7FB]/25 text-[#FDEAF3] text-xs font-sans font-medium tracking-[0.2em] uppercase hover:border-[#EA90B5] hover:text-[#EA90B5] transition-all duration-300 text-center"
              >
                REVIEWS
              </a>
            </div>

            {/* Clean Formulation Attributes */}
            <div className="pt-4 sm:pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-[11px] text-[#F4CEDF]/85 tracking-[0.18em] uppercase font-sans">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EA90B5]" />
                <span>0% BLEACH &amp; STEROIDS</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EA90B5]" />
                <span>PARABEN &amp; SULPHATE FREE</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EA90B5]" />
                <span>CRUELTY FREE</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Product Jar Presentation */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-2 lg:py-0 order-1 lg:order-2">
            {/* Ambient Backlight Halo */}
            <div className="absolute w-[260px] h-[260px] sm:w-[380px] sm:h-[380px] rounded-full bg-gradient-to-tr from-[#AE3E64]/45 via-[#EA90B5]/20 to-transparent blur-3xl pointer-events-none" />

            {/* Central Product Jar Container */}
            <div className="relative group">
              <div className="relative w-[240px] h-[280px] sm:w-[340px] sm:h-[400px] lg:w-[380px] lg:h-[450px] flex items-center justify-center animate-float-slow">
                <Image
                  src="/images/rugby-skin-revival-jar.png"
                  alt="Rugby White Skin Revival Skincare Jar"
                  width={440}
                  height={520}
                  priority
                  className="object-contain drop-shadow-[0_32px_48px_rgba(0,0,0,0.55)] transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Floating Batch & Price Badge */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:-left-6 bg-[#2A0912]/90 backdrop-blur-md border border-[#EA90B5]/35 px-4 py-3 shadow-2xl flex items-center gap-3 min-w-[220px]">
                <div className="w-8 h-8 rounded-full bg-[#581527] border border-[#EA90B5]/40 flex items-center justify-center shrink-0">
                  {inStock ? (
                    <Sparkles className="w-4 h-4 text-[#EA90B5]" />
                  ) : (
                    <ShieldCheck className="w-4 h-4 text-[#EA90B5]" />
                  )}
                </div>
                <div className="text-left font-sans">
                  <span className="block text-[10px] text-[#EA90B5] uppercase tracking-[0.2em] font-semibold">
                    35G GLASS JAR
                  </span>
                  <span className="text-xs font-medium text-[#FEF7FB] block">
                    {inStock ? `Night Cream • ₹${price}` : "Batch Sold Out · Restocking"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#shop"
        className="hidden sm:flex absolute bottom-5 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-[#F4CEDF]/75 hover:text-[#FEF7FB] transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-sans">
          SCROLL TO DISCOVER
        </span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce stroke-[1.5]" />
      </a>
    </section>
  );
}
