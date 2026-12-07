"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Star,
  Sparkles,
  Plus,
  Minus,
} from "lucide-react";
import { flagshipProduct } from "@/data/products";
import { useLivePrice } from "@/hooks/useLivePrice";
import { siteConfig } from "@/data/siteConfig";
import { useCart } from "@/context/CartContext";
import { generateSingleProductWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/Icons";

export default function AmbarShopSection() {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { price, inStock } = useLivePrice();
  const { addToCart, openCart } = useCart();
  const router = useRouter();

  const product = { ...flagshipProduct, price, inStock };
  const galleryImages = product.images.slice(0, 5);
  const savings = Math.max(0, product.originalPrice - product.price);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    openCart();
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    router.push("/checkout");
  };

  const handleWhatsApp = () => {
    const url = generateSingleProductWhatsAppUrl({
      productName: product.name,
      quantity,
      price: product.price * quantity,
    });
    window.open(url, "_blank");
  };

  return (
    <section
      id="shop"
      className="relative z-20 py-16 sm:py-24 bg-[#FEF7FB] text-[#2A1018] border-b border-[#F4CEDF] scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Interactive Product Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/5] rounded-2xl sm:rounded-[32px] overflow-hidden bg-[#FFFFFF] shadow-[0_32px_64px_-32px_rgba(63,14,27,0.28)] border border-[#F4CEDF] p-6 sm:p-8 flex items-center justify-center group">
              <Image
                src={galleryImages[selectedImage] || galleryImages[0]}
                alt={`${product.name} view ${selectedImage + 1}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-4 sm:p-6 transition-transform duration-500 group-hover:scale-[1.03]"
              />

              {/* Top Corner Status Pill */}
              <div
                className={`absolute top-4 left-4 sm:top-6 sm:left-6 z-10 px-3.5 py-1.5 rounded-full text-[10px] font-sans tracking-[0.2em] uppercase font-bold shadow-sm ${
                  product.inStock
                    ? "bg-[#581527] text-[#FEF7FB]"
                    : "bg-red-700 text-white"
                }`}
              >
                {product.inStock ? "SIGNATURE RITUAL" : "BATCH SOLD OUT"}
              </div>

              {savings > 0 && (
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 px-3 py-1 rounded-full bg-[#FDEAF3] border border-[#F4CEDF] text-[#581527] text-[10px] font-sans font-bold tracking-wider uppercase">
                  SAVE ₹{savings}
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            <div className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto pb-1 scrollbar-none">
              {galleryImages.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-white border-2 overflow-hidden flex-shrink-0 transition-all cursor-pointer ${
                    selectedImage === idx
                      ? "border-[#581527] ring-2 ring-[#581527]/15"
                      : "border-[#F4CEDF] opacity-70 hover:opacity-100"
                  }`}
                  aria-label={`View image ${idx + 1}`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    fill
                    sizes="80px"
                    className="object-contain p-1.5"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Editorial Product Details & Buy Box */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-sans tracking-[0.28em] uppercase text-[#AE3E64] font-bold">
                  INTRODUCING
                </span>
                <div className="inline-flex items-center gap-1.5 text-xs font-sans">
                  <div className="flex items-center text-[#AE3E64]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="font-bold text-[#581527]">{product.rating}</span>
                  <span className="text-[#8A304C]">({product.reviewCount})</span>
                </div>
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl text-[#581527] tracking-tight leading-[1.06]">
                RUGBY WHITE NIGHT CREAM.
              </h2>
              <p className="font-serif italic text-base sm:text-lg text-[#8A304C]">
                Radiance Nourishing Night Ritual Cream
              </p>
              <p className="font-sans text-sm text-[#2A1018]/80 font-light leading-relaxed pt-1">
                Crafted with pure botanicals and Niacinamide to visibly fade dark spots, lift sun tan, and restore overnight glass-skin luminosity.
              </p>
            </div>

            {/* Price & Weight */}
            <div className="flex flex-wrap items-baseline gap-3.5 py-3 border-y border-[#F4CEDF]/80">
              <span className="font-serif text-3xl sm:text-4xl font-bold text-[#581527]">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-sm text-[#8A304C] line-through font-sans">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
              <span className="text-xs text-[#8A304C] font-sans">
                {product.netWeight} · Daily Night Care
              </span>
              {!product.inStock && (
                <span className="ml-auto px-3 py-1 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider bg-red-100 text-red-700 border border-red-200">
                  OUT OF STOCK
                </span>
              )}
            </div>

            {/* Structured Facts Table */}
            <ul className="divide-y divide-[#F4CEDF]/70 border-b border-[#F4CEDF]/70 text-xs font-sans">
              <li className="py-3 flex justify-between gap-4">
                <b className="font-semibold text-[#581527] tracking-wider uppercase min-w-[110px]">
                  Key Actives
                </b>
                <span className="text-[#2A1018]/80 text-right">
                  Niacinamide, Green Tea &amp; Centella
                </span>
              </li>
              <li className="py-3 flex justify-between gap-4">
                <b className="font-semibold text-[#581527] tracking-wider uppercase min-w-[110px]">
                  Texture
                </b>
                <span className="text-[#2A1018]/80 text-right">
                  Weightless emulsion, non-sticky finish
                </span>
              </li>
              <li className="py-3 flex justify-between gap-4">
                <b className="font-semibold text-[#581527] tracking-wider uppercase min-w-[110px]">
                  How to Use
                </b>
                <span className="text-[#2A1018]/80 text-right">
                  Massage nightly on cleansed face &amp; neck
                </span>
              </li>
              <li className="py-3 flex justify-between gap-4">
                <b className="font-semibold text-[#581527] tracking-wider uppercase min-w-[110px]">
                  Purity
                </b>
                <span className="text-[#2A1018]/80 text-right">
                  0% Bleach, Steroids or Parabens
                </span>
              </li>
              <li className="py-3 flex justify-between gap-4">
                <b className="font-semibold text-[#581527] tracking-wider uppercase min-w-[110px]">
                  Packaging
                </b>
                <span className="text-[#2A1018]/80 text-right">
                  Tamper-sealed 35g luxury glass jar
                </span>
              </li>
            </ul>

            {/* Actions */}
            <div className="pt-1 space-y-3">
              {product.inStock ? (
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3">
                    {/* Quantity Stepper */}
                    <div className="flex items-center justify-between rounded-full border border-[#F4CEDF] px-4 py-3 w-full sm:w-36 bg-[#FFFFFF]">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-1 hover:text-[#581527] text-[#8A304C] cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-sans text-sm font-bold text-[#581527]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        className="p-1 hover:text-[#581527] text-[#8A304C] cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Add to Bag */}
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className="flex-1 py-3.5 px-6 rounded-full bg-[#581527] hover:bg-[#3F0E1B] text-[#FEF7FB] text-xs font-sans tracking-[0.18em] uppercase font-bold transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4 text-[#EA90B5]" />
                      <span>ADD TO BAG · ₹{(product.price * quantity).toLocaleString("en-IN")}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={handleBuyNow}
                      className="py-3.5 px-5 rounded-full border border-[#581527] text-[#581527] hover:bg-[#581527] hover:text-[#FEF7FB] text-xs font-sans tracking-[0.16em] uppercase font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>EXPRESS CHECKOUT</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsApp}
                      className="py-3.5 px-5 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white text-xs font-sans tracking-[0.16em] uppercase font-bold transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-white" />
                      <span>ORDER ON WHATSAPP</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="p-4 rounded-2xl bg-red-50/90 border border-red-200 text-center space-y-1">
                    <p className="font-serif font-bold text-base text-red-900">
                      CURRENTLY OUT OF STOCK
                    </p>
                    <p className="text-xs font-sans text-red-700">
                      Fresh jars are currently in small-batch preparation. Tap below to receive priority restock notification.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      disabled
                      className="flex-1 py-4 px-6 rounded-full bg-gray-200 text-gray-500 text-xs font-sans tracking-[0.18em] uppercase font-bold flex items-center justify-center gap-2 cursor-not-allowed border border-gray-300"
                    >
                      <span>ORDERING PAUSED</span>
                    </button>
                    <a
                      href={`https://wa.me/91${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                        "Hello Rugby White! 🌿 The Rugby White Night Cream is out of stock. Please notify me as soon as new stock is available!"
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-4 px-6 rounded-full bg-[#581527] hover:bg-[#3F0E1B] text-white text-xs font-sans tracking-[0.16em] uppercase font-bold transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer text-center"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-white" />
                      <span>NOTIFY ME ON RESTOCK</span>
                    </a>
                  </div>
                </div>
              )}

              {/* Full Details Link */}
              <div className="pt-1 text-center sm:text-left">
                <Link
                  href="/products/rugby-white-night-cream"
                  className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-[#581527] hover:text-[#AE3E64] transition-colors underline underline-offset-4"
                >
                  <span>Explore full ingredient list &amp; 10-day skin ritual</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2 text-[11px] text-[#8A304C] pt-2">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#581527]" />
                  100% Original Formula
                </span>
                <span className="hidden sm:inline">•</span>
                <span className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#581527]" />
                  Free Express Shipping
                </span>
                <span className="hidden sm:inline">•</span>
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#581527]" />
                  Concierge Support
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
