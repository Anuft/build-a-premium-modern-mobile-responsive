export interface SiteConfig {
  brandName: string;
  brandTagline: string;
  brandMonogram: string;
  whatsappNumber: string;
  whatsappFormatted: string;
  instagramUrl: string;
  instagramHandle: string;
  contactEmail: string;
  supportHours: string;
  address: {
    line1: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  currency: {
    symbol: string;
    code: string;
  };
  freeShippingThreshold: number;
  deliveryTimeDays: string;
  announcements: string[];
}

export const siteConfig: SiteConfig = {
  brandName: "RUGBY WHITE",
  brandTagline: "GLOW IS NOT A TREND. IT'S A FEELING.",
  brandMonogram: "RW",
  whatsappNumber: "9207341674",
  whatsappFormatted: "+91 92073 41674",
  instagramUrl: "https://www.instagram.com/rugbywhite.in/",
  instagramHandle: "@rugbywhite.in",
  contactEmail: "care@rugbywhite.in",
  supportHours: "Monday – Saturday: 10:00 AM – 8:00 PM IST",
  address: {
    line1: "Rugby White Botanical Studio",
    city: "Kasaragod",
    state: "Kerala",
    country: "India",
    postalCode: "671121",
  },
  currency: {
    symbol: "₹",
    code: "INR",
  },
  freeShippingThreshold: 0,
  deliveryTimeDays: "2–4 Business Days Express Pan-India Delivery",
  announcements: [
    "COMPLIMENTARY EXPRESS SHIPPING ACROSS INDIA ON ALL ORDERS",
    "PURE BOTANICAL NIGHT CARE · 0% BLEACH, STEROIDS OR PARABENS",
    "DIRECT WHATSAPP CONCIERGE & ORDER TRACKING",
    "DERMATOLOGICALLY TESTED FOR ALL INDIAN SKIN TYPES",
  ],
};

export const navLinks = [
  { label: "HOME", href: "/" },
  { label: "SHOP", href: "/shop" },
  { label: "NIGHT CREAM", href: "/products/rugby-white-night-cream" },
  { label: "OUR STORY", href: "/about" },
  { label: "TRACK ORDER", href: "/track-order" },
  { label: "CONTACT", href: "/contact" },
];

export const categoryLinks = [
  {
    id: "night-care",
    name: "Night Ritual Cream",
    slug: "rugby-white-night-cream",
    description: "Radiance nourishing night emulsion with Niacinamide, Green Tea & Centella.",
    image: "/images/rugby-skin-revival.jpg",
    itemCount: "Signature 35g Jar",
  },
];

export const legalLinks = [
  { label: "SHIPPING & DELIVERY", href: "/shipping-returns" },
  { label: "RETURNS & REFUNDS", href: "/shipping-returns" },
  { label: "TRACK ORDER", href: "/track-order" },
  { label: "PRIVACY POLICY", href: "/privacy-policy" },
  { label: "TERMS OF SERVICE", href: "/terms" },
];
