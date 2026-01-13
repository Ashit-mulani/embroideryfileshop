"use client";

import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CartProduct } from "@/types/route-type";
import { getDiscountedPrice } from "@/utils/getPrice";
import {
  AddToCart,
  BuyNowTwo,
  RemoveFromWishList,
} from "@/components/mod/shared/ActionBtn";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/providers/redux-provider";
import { setWishList } from "@/lib/store/slice/user/wishList-slice";
import Nodata from "@/components/mod/shared/Nodata";

export default function WishlistPage({
  products,
}: {
  products: CartProduct[];
}) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setWishList(products));
  }, [products]);

  const { items } = useAppSelector((state) => state.wishList);

  const safeItems: CartProduct[] = Array.isArray(items) ? items : [];

  return safeItems && safeItems.length ? (
    <div className="mx-auto max-w-7xl px-4">
      <div className="flex items-baseline gap-2 py-4">
        <h1 className="text-2xl font-semibold">My Wishlist</h1>
        <span className="text-muted-foreground text-sm font-medium">
          {safeItems?.length} products
        </span>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {safeItems.map((product) => {
          const discountedPrice = getDiscountedPrice(
            product?.price,
            product?.discount,
          );
          return (
            <Card
              key={product?._id}
              className="group overflow-hidden pt-0 transition hover:shadow-md"
            >
              <div className="relative">
                <Link href={`/product/${product?.slug}`}>
                  <img
                    src={product?.images?.[0]}
                    alt={product?.title}
                    width={400}
                    height={400}
                    className="h-60 w-full object-cover"
                  />
                </Link>

                {product?.discount > 0 && (
                  <Badge className="bg-custom-color absolute top-2 left-2 text-white">
                    {product?.discount}% OFF
                  </Badge>
                )}
              </div>
              <CardContent className="space-y-2 pt-4">
                <Link
                  href={`/product/${product?.slug}`}
                  className="line-clamp-2 font-medium hover:text-blue-500 hover:underline"
                >
                  {product?.title}
                </Link>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">${discountedPrice}</span>
                  {product?.discount > 0 && (
                    <span className="text-muted-foreground text-sm line-through">
                      ${product?.price}
                    </span>
                  )}
                </div>
              </CardContent>
              <CardFooter className="flex items-center justify-between gap-2">
                <RemoveFromWishList product={product} />
                <div className="flex items-center gap-1">
                  <AddToCart product={product} />
                  <BuyNowTwo product={product} />
                </div>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  ) : (
    <Nodata title="Your Wish List is empty !" />
  );
}
