"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { InstagramIcon } from "@/components/Icons";
import { useLivePrice } from "@/hooks/useLivePrice";

export default function InstagramGallery() {
  const { price, inStock } = useLivePrice();

  const communityShots = [
    {
      image: "/images/instagram/DX1j8ajEbuB.jpg",
      title: "Glow That Speaks",
      caption: "Signature night ritual radiance",
      href: "https://www.instagram.com/p/DX1j8ajEbuB/",
    },
    {
      image: "/images/instagram/DZSAtQIxL-y.jpg",
      title: "Nature's Calm",
      caption: "Botanical care crafted in Kerala",
      href: "https://www.instagram.com/p/DZSAtQIxL-y/",
    },
    {
      image: "/images/instagram/DX6C8-Skat0.jpg",
      title: "Clean Formulation",
      caption: "35g glass jar night emulsion",
      href: "https://www.instagram.com/p/DX6C8-Skat0/",
    },
    {
      image: "/images/instagram/DXvGsAcE1Cc.jpg",
      title: "Sun Tan Revival",
      caption: "10-day evening clarity routine",
      href: "https://www.instagram.com/p/DXvGsAcE1Cc/",
    },
    {
      image: "/images/instagram/DXxy7lBk4cD.jpg",
      title: "10 Days Challenge",
      caption: "Clearer, brighter, smoother skin",
      href: "https://www.instagram.com/p/DXxy7lBk4cD/",
    },
    {
      image: "/images/instagram/DcK0UwPRNUE.jpg",
      title: "Ritual Twin Pack",
      caption: "Stock up for consistent care",
      href: "https://www.instagram.com/p/DcK0UwPRNUE/",
    },
  ];

  return (
    <section className="py-20 sm:py-24 bg-[#FEF7FB] text-[#2A1018] border-b border-[#F4CEDF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-6">
          <div className="space-y-2">
            <span className="text-xs font-sans tracking-[0.28em] uppercase text-[#AE3E64] font-bold flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#AE3E64]" />
              <span>@RUGBYWHITE.IN JOURNAL</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#581527] tracking-tight">
              The Rugby White Community
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#581527] text-xs font-sans tracking-[0.18em] uppercase font-bold text-[#581527] hover:bg-[#581527] hover:text-white transition-all duration-300"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>FOLLOW {siteConfig.instagramHandle}</span>
            </a>

            <a
              href={`https://wa.me/91${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                inStock
                  ? `Hello Rugby White! 🌿 I would like to order the Rugby White Night Cream 35g (₹${price}).`
                  : "Hello Rugby White! 🌿 Please notify me when the Rugby White Night Cream is back in stock."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#581527] text-xs font-sans tracking-[0.18em] uppercase font-bold text-[#FFFFFF] hover:bg-[#3F0E1B] transition-all duration-300 shadow-sm cursor-pointer"
            >
              <span>{inStock ? `ORDER ON WHATSAPP · ₹${price}` : "NOTIFY ON RESTOCK"}</span>
            </a>
          </div>
        </div>

        {/* 6-Card Community Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {communityShots.map((shot) => (
            <a
              key={shot.title}
              href={shot.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#F4CEDF] shadow-xs hover:shadow-xl transition-all duration-300 block"
            >
              <Image
                src={shot.image}
                alt={shot.title}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 16vw"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3F0E1B]/95 via-[#3F0E1B]/70 to-transparent p-3.5 pt-10 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#FEF7FB] truncate">
                    {shot.title}
                  </span>
                  <ArrowUpRight className="w-3 h-3 text-[#EA90B5] shrink-0" />
                </div>
                <span className="text-[9px] font-sans text-[#F4CEDF]/85 block pt-0.5 truncate">
                  {shot.caption}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
