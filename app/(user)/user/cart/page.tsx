import type { Metadata } from "next";
import Nodata from "@/components/mod/shared/Nodata";
import { serverFetch } from "@/lib/server-fetch";
import { CartDataRes } from "@/types/route-type";
import CartPage from "./CartPage";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Your Cart | Shop",
    description: "View and manage products in your shopping cart.",
    openGraph: {
      title: "Your Cart | Shop",
      description: "View and manage products in your shopping cart.",
      type: "website",
    },
  };
}

export default async function Cart() {
  const cart: CartDataRes = await serverFetch("/api/cart", {
    auth: "user",
    cache: "no-store",
  });

  if (!cart) {
    return (
      <Nodata title="Something went wrong, Failed to load your cart, please try later" />
    );
  }

  if (!Array.isArray(cart.productIds) || cart.productIds.length <= 0) {
    return <Nodata title="Your cart is empty !" />;
  }

  return <CartPage products={cart?.productIds} />;
}
