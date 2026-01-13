"use client";

import PayPalDrawer from "@/components/mod/auth/PayPalDrawer";
import { RemoveFromCart } from "@/components/mod/shared/ActionBtn";
import Nodata from "@/components/mod/shared/Nodata";
import { Loader } from "@/components/other/Loader";
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/lib/providers/redux-provider";
import { setCart } from "@/lib/store/slice/user/cart-slice";
import { useCreateOrder } from "@/lib/tanstack/order-tanstack";
import { CartProduct } from "@/types/route-type";
import { getDiscountedPrice } from "@/utils/getPrice";
import Link from "next/link";
import { useEffect, useState } from "react";

const CartPage = ({ products }: { products: CartProduct[] }) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setCart(products));
  }, [products]);

  const { items } = useAppSelector((state) => state.cart);

  const safeItems: CartProduct[] = Array.isArray(items) ? items : [];

  const subtotal = safeItems.reduce(
    (sum, p) => sum + (typeof p?.price === "number" ? p.price : 0),
    0,
  );

  const totalDiscount = safeItems.reduce(
    (sum, p) =>
      sum +
      (typeof p?.price === "number" && typeof p?.discount === "number"
        ? p.price - getDiscountedPrice(p.price, p.discount)
        : 0),
    0,
  );

  const [open, setOpen] = useState(false);

  const total = subtotal - totalDiscount;

  const { mutateAsync, isPending, isError, error, data } = useCreateOrder();

  return safeItems && safeItems.length ? (
    <div className="mx-auto max-w-7xl px-4">
      <div className="flex items-baseline gap-2 py-4">
        <h1 className="text-2xl font-semibold">Cart</h1>
        <span className="text-muted-foreground text-sm font-medium">
          {safeItems?.length} products
        </span>
      </div>
      <div className="flex flex-wrap-reverse items-start justify-between gap-8 md:flex-nowrap">
        <div className="space-y-6 lg:col-span-2">
          {safeItems.map((product: CartProduct) => {
            const discountedPrice = getDiscountedPrice(
              product?.price,
              product?.discount,
            );

            return (
              <div key={product?._id} className="flex gap-4 border-b pb-6">
                <img
                  src={product?.images?.[0]}
                  alt={product?.title}
                  width={120}
                  height={134}
                  className="max-h-[134px] max-w-[120px] rounded object-cover"
                />
                <div className="flex flex-1 justify-between">
                  <div className="space-y-1">
                    <Link
                      href={`/product/${product?.slug}`}
                      target="_blank"
                      className="line-clamp-2 font-medium hover:text-blue-500 hover:underline"
                    >
                      {product?.title}
                    </Link>
                    <p className="text-sm text-gray-500">
                      Discount: {product?.discount}%
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-green-500">
                        ${discountedPrice}
                      </span>
                      {product?.discount > 0 && (
                        <span className="text-sm text-red-500 line-through">
                          ${product?.price}
                        </span>
                      )}
                    </div>
                    <RemoveFromCart product={product} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {items && items.length > 0 && (
          <div className="h-fit w-full space-y-4 rounded-lg border p-6 font-medium md:max-w-100">
            <h2 className="text-lg font-semibold">Order Summary</h2>
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Discount</span>
              <span className="font-semibold text-green-600">
                - ${totalDiscount.toFixed(2)}
              </span>
            </div>
            <hr />
            <div className="flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <Button
              onClick={async () =>
                await mutateAsync({
                  productIds: items.map((item) => item._id),
                  isFromCart: true,
                }).then(() => setOpen(true))
              }
              disabled={isPending}
              className="smooth h-12 w-full rounded-full text-lg font-semibold"
            >
              {isPending && <Loader />} Checkout
            </Button>
            {isError && (
              <span className="text-xs font-medium text-red-500">
                {error?.message || "failed to create order"}
              </span>
            )}
          </div>
        )}
      </div>
      <PayPalDrawer
        open={open}
        order={data?.order}
        onOpenChange={setOpen}
        paypalOrderId={data?.paypalOrderId}
        currency={data?.currency}
      />
    </div>
  ) : (
    <Nodata title="Your Cart is empty !" />
  );
};

export default CartPage;
