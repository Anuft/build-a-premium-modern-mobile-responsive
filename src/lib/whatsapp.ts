import { siteConfig } from "@/data/siteConfig";
import { flagshipProduct } from "@/data/products";

function normalizeIndianWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  return digits.startsWith("91") && digits.length === 12 ? digits : `91${digits}`;
}

export interface WhatsAppOrderDetails {
  productName: string;
  quantity: number;
  price: number | string;
  customerName?: string;
  customerAddress?: string;
  notes?: string;
}

export function generateSingleProductWhatsAppUrl(details: WhatsAppOrderDetails): string {
  const fullNumber = normalizeIndianWhatsAppNumber(siteConfig.whatsappNumber);
  const message = `Hello Rugby White! 🌿

I would like to place an order from your website:

• Product: ${details.productName}
• Quantity: ${details.quantity}
• Total: ₹${details.price}

Please confirm my order and share delivery / payment details. Thank you!`;

  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;
}

export interface CartCheckoutItem {
  name: string;
  quantity: number;
  price: number;
}

export interface FullCartWhatsAppOrder {
  items: CartCheckoutItem[];
  subtotal: number;
  shipping: number;
  total: number;
  customerName?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  notes?: string;
}

export function generateCartWhatsAppUrl(order: FullCartWhatsAppOrder): string {
  const fullNumber = normalizeIndianWhatsAppNumber(siteConfig.whatsappNumber);

  const itemsList = order.items
    .map((item, idx) => `${idx + 1}. ${item.name} (Qty: ${item.quantity}) — ₹${item.price * item.quantity}`)
    .join("\n");

  let message = `Hello Rugby White!

I would like to place an order from your website.

ORDER DETAILS:
${itemsList}

Subtotal: ₹${order.subtotal}
Shipping: ${order.shipping === 0 ? "FREE" : `₹${order.shipping}`}
TOTAL: ₹${order.total}`;

  if (order.customerName) {
    message += `\n\nDELIVERY INFORMATION:
Name: ${order.customerName}
Phone: ${order.phone || "Not provided"}
Address: ${order.address || ""}, ${order.city || ""}, ${order.state || ""} - ${order.pincode || ""}`;
  }

  if (order.notes) {
    message += `\nNotes: ${order.notes}`;
  }

  message += `\n\nPlease confirm availability and payment details. Thank you!`;

  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;
}

export function generateConciergeWhatsAppUrl(customPrice?: number): string {
  const fullNumber = normalizeIndianWhatsAppNumber(siteConfig.whatsappNumber);
  const activePrice = customPrice ?? flagshipProduct.price;
  const message = `Hello Rugby White! 🌿 I would like to order the Rugby White Night Cream 35g (₹${activePrice}). Please confirm details!`;
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;
}
