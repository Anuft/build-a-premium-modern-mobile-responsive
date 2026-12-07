import { NextResponse } from "next/server";
import { flagshipProduct } from "@/data/products";
import inventoryData from "../../../../data/inventory.json";

export const dynamic = "force-static";

export async function GET() {
  const items = Array.isArray(inventoryData) ? inventoryData : [];
  const flagship = items.find((i) => i.id === "rugby-white-night-cream") || items[0] || null;
  const price = flagship ? Number(flagship.price) : flagshipProduct.price;
  const stock = flagship ? Number(flagship.stock) : (flagshipProduct.inStock ? 100 : 0);
  const inStock = flagship ? (Boolean(flagship.inStock) && stock > 0) : (flagshipProduct.inStock && stock > 0);

  return NextResponse.json({
    success: true,
    price,
    inStock,
    stock,
    flagship,
    items,
  });
}
