"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, User, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { WhatsAppIcon, InstagramIcon } from "@/components/Icons";
import { useLivePrice } from "@/hooks/useLivePrice";
import { useCart } from "@/context/CartContext";

export default function AmbarNavbar() {
  const { price, inStock } = useLivePrice();
  const { items, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const leftNavLinks = [
    { label: "HOME", href: "/" },
    { label: "SHOP", href: "/shop" },
    { label: "OUR STORY", href: "/about" },
    { label: "REVIEWS", href: "/#face-reviews" },
  ];

  const whatsappHref = `https://wa.me/91${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    inStock
      ? `Hello Rugby White! 🌿 I would like to order the Rugby White Night Cream 35g (₹${price}). Please confirm details!`
      : "Hello Rugby White! 🌿 Please notify me when the Rugby White Night Cream is back in stock."
  )}`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-[#3F0E1B] text-[#FEF7FB] text-[10px] sm:text-[11px] font-sans tracking-[0.2em] sm:tracking-[0.24em] uppercase py-2 px-4 text-center border-b border-[#AE3E64]/25 flex items-center justify-center gap-2.5">
        <span className="truncate">FREE EXPRESS SHIPPING ACROSS INDIA</span>
        <span className="hidden sm:inline text-[#EA90B5]/60">•</span>
        {inStock ? (
          <span className="hidden sm:inline text-[#EA90B5] font-semibold">
            FRESH BATCH IN STOCK · ₹{price}
          </span>
        ) : (
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[#FDEAF3] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
            BATCH SOLD OUT · RESTOCK ALERTS OPEN
          </span>
        )}
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#FEF7FB]/95 backdrop-blur-xl shadow-[0_10px_30px_-15px_rgba(63,14,27,0.18)] border-b border-[#F4CEDF] py-3"
            : "bg-[#FEF7FB]/92 backdrop-blur-md border-b border-[#F4CEDF]/75 py-3.5 sm:py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center min-h-[42px] gap-2">
            {/* Left Column: Navigation Links (Desktop) / Hamburger (Mobile & Tablet) */}
            <div className="flex items-center justify-start">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="lg:hidden p-2 -ml-2 rounded-full text-[#2A1018] hover:text-[#581527] hover:bg-[#FDEAF3] transition-colors cursor-pointer"
                aria-label="Toggle Navigation Menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <nav className="hidden lg:flex items-center space-x-5 xl:space-x-7 text-[11px] font-sans tracking-[0.2em] uppercase font-semibold">
                {leftNavLinks.map((link) => {
                  const isHome = link.href === "/";
                  const isActive = isHome
                    ? pathname === "/"
                    : link.href.startsWith("/#")
                    ? false
                    : pathname.startsWith(link.href);
                  const isReviews = link.label === "REVIEWS";

                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      className={`transition-colors whitespace-nowrap py-1 relative ${
                        isReviews ? "hidden xl:inline-block" : ""
                      } ${
                        isActive
                          ? "text-[#AE3E64] font-bold"
                          : "text-[#2A1018]/80 hover:text-[#581527]"
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#AE3E64] rounded-full" />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Center Column: Brand Wordmark */}
            <div className="justify-self-center">
              <Link
                href="/"
                className="flex flex-col items-center text-center group"
                aria-label="Rugby White Home"
              >
                <div className="flex items-center gap-2">
                  <div className="hidden xs:flex sm:flex w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#581527]/80 items-center justify-center text-[#581527] font-serif font-semibold text-[11px] tracking-wider group-hover:border-[#AE3E64] group-hover:text-[#AE3E64] transition-colors">
                    RW
                  </div>
                  <span className="font-serif tracking-[0.2em] sm:tracking-[0.24em] text-lg sm:text-2xl font-semibold text-[#581527] leading-none whitespace-nowrap group-hover:text-[#3F0E1B] transition-colors">
                    RUGBY WHITE
                  </span>
                </div>
                <span className="font-sans text-[8px] sm:text-[9px] tracking-[0.34em] uppercase text-[#8A304C] mt-0.5 font-medium">
                  SKINCARE RITUALS
                </span>
              </Link>
            </div>

            {/* Right Column: Actions */}
            <div className="flex items-center justify-end gap-1.5 sm:gap-3">
              {/* Instagram */}
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex p-2 rounded-full text-[#2A1018]/80 hover:text-[#AE3E64] hover:bg-[#FDEAF3]/70 transition-colors"
                aria-label="Instagram @rugbywhite.in"
                title="Follow @rugbywhite.in on Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              {/* Customer Login */}
              <Link
                href="/login"
                className="hidden sm:inline-flex p-2 rounded-full text-[#2A1018]/80 hover:text-[#AE3E64] hover:bg-[#FDEAF3]/70 transition-colors"
                aria-label="Customer Sign In"
                title="Sign In / Account"
              >
                <User className="w-4 h-4 stroke-[1.8]" />
              </Link>

              {/* Cart Drawer Trigger */}
              <button
                type="button"
                onClick={openCart}
                className="relative p-2 rounded-full text-[#2A1018]/85 hover:text-[#581527] hover:bg-[#FDEAF3]/70 transition-colors cursor-pointer"
                aria-label="Open Shopping Bag"
                title="Shopping Bag"
              >
                <ShoppingBag className="w-4 h-4 stroke-[1.8]" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#581527] text-[#FEF7FB] text-[9px] font-bold flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* WhatsApp Direct Order / Restock Button */}
              {inStock ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 sm:px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white text-[10px] sm:text-[11px] font-sans font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 shadow-sm hover:shadow-md"
                  aria-label="Order on WhatsApp"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 fill-white" />
                  <span className="hidden md:inline">ORDER</span>
                </a>
              ) : (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-[#581527] hover:bg-[#3F0E1B] border border-[#AE3E64]/50 text-[#FEF7FB] text-[10px] font-sans font-semibold tracking-wider uppercase transition-all flex items-center gap-1.5 shadow-sm"
                  aria-label="Notify me when back in stock"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EA90B5] animate-pulse" />
                  <span className="hidden sm:inline">RESTOCK ALERT</span>
                  <span className="sm:hidden">NOTIFY</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Slide-Down Menu (matches lg:hidden hamburger!) */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FEF7FB]/98 backdrop-blur-xl border-b border-[#F4CEDF] shadow-xl animate-fade-in px-6 py-6 space-y-5">
          <nav className="flex flex-col space-y-1 text-xs font-sans tracking-[0.2em] uppercase font-semibold">
            {[
              { label: "HOME", href: "/" },
              { label: "SHOP NIGHT CREAM", href: "/shop" },
              { label: "PRODUCT RITUAL DETAILS", href: "/products/rugby-white-night-cream" },
              { label: "REAL FACE REVIEWS", href: "/#face-reviews" },
              { label: "OUR STORY", href: "/about" },
              { label: "TRACK ORDER", href: "/track-order" },
              { label: "CONTACT CONCIERGE", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-3 border-b border-[#F4CEDF]/60 flex items-center justify-between transition-colors ${
                  pathname === item.href ? "text-[#AE3E64] font-bold" : "text-[#2A1018] hover:text-[#581527]"
                }`}
              >
                <span>{item.label}</span>
                <span className="text-[#AE3E64]/60 text-[10px]">→</span>
              </Link>
            ))}

            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 border-b border-[#F4CEDF]/60 text-[#581527] font-bold flex items-center justify-between"
            >
              <span>SIGN IN / ACCOUNT</span>
              <User className="w-4 h-4 text-[#AE3E64]" />
            </Link>
          </nav>

          <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-sans text-[#8A304C]">
            <span>Direct WhatsApp Concierge:</span>
            <a
              href={`https://wa.me/91${siteConfig.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1D9F4D] font-bold inline-flex items-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
              <span>{siteConfig.whatsappFormatted}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
