"use client";

import { Button } from "@/components/ui/button";
import { CategorySlice, ProductSlice } from "@/types/slice-type";
import { ChevronDown, HeartPlus, ShoppingBag } from "lucide-react";
import Ratings from "./Ratings";
import Price from "./Price";
import Link from "next/link";
import { Short } from "./Filters";
import { useSize } from "@/hooks/useSize";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AddToCart, AddtoWishList } from "./ActionBtn";

const ProductList = ({ products }: { products: ProductSlice[] }) => {
  const isMobile = useSize(700);

  return (
    <div className="flex flex-col items-center gap-3 p-2 md:p-3 md:px-8">
      <div className="flex w-full justify-end">{!isMobile && <Short />}</div>
      <div className="grid cursor-pointer grid-cols-2 gap-2 pb-20 sm:grid-cols-3 md:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4">
        {products?.map((p) => (
          <ProductCartd key={p._id || p.slug} p={p} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;

export const SearchProductList = ({
  products,
  categories,
  nav = true,
}: {
  products?: ProductSlice[];
  categories?: CategorySlice[];
  nav?: boolean;
}) => {
  const isMobile = useSize(700);

  return (
    <div className="flex w-full flex-col gap-2">
      {nav && (
        <nav className="scrollbar-hide relative flex flex-wrap items-center justify-between gap-2 overflow-x-auto py-1">
          <div className="flex items-center">
            {isMobile ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="max-h-7 w-full min-w-[120px] justify-between rounded-full pl-3 text-[13px]"
                  >
                    Related Categories <ChevronDown />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full">
                  {categories?.map((c: CategorySlice) => (
                    <Link
                      href={`/category/${c.slug}`}
                      key={c?._id || c?.slug}
                      className="shrink-0"
                    >
                      <DropdownMenuItem asChild>
                        <div className="flex items-center gap-2">
                          <Avatar className="size-6">
                            <AvatarImage src={c?.image} />
                            <AvatarFallback>
                              {c?.name?.slice(0, 1).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <span>{c.name}</span>
                        </div>
                      </DropdownMenuItem>
                    </Link>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              categories?.map((c) => (
                <Link
                  key={c._id || c.slug}
                  href={`/category/${c.slug}`}
                  className="cursor-pointer"
                >
                  <Button
                    variant="link"
                    size="sm"
                    className="text-muted-foreground shrink-0 px-2 hover:text-blue-600"
                  >
                    {c.name}
                  </Button>
                </Link>
              ))
            )}
          </div>
          <Short />
        </nav>
      )}
      <div className="grid grid-cols-2 gap-2 px-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {products &&
          products?.length > 0 &&
          products?.map((p) => <ProductCartd key={p._id || p.slug} p={p} />)}
      </div>
    </div>
  );
};

const ProductCartd = ({ p }: { p: ProductSlice }) => {
  return (
    <Link
      href={`/product/${p?.slug}`}
      target="_blank"
      className="group border-muted bg-background flex w-full max-w-62 flex-col justify-between overflow-hidden rounded-lg border transition hover:shadow-md"
    >
      <div>
        <div className="bg-muted relative aspect-[4/5]">
          <AddtoWishList product={p} />
          <img
            src={p?.images?.[0]}
            alt={p?.title}
            className="h-full w-full object-cover transition group-hover:scale-102"
          />
        </div>
        <div className="flex flex-col gap-1.5 p-2">
          <h1 className="text-foreground line-clamp-2 text-sm font-normal">
            {p?.title}
          </h1>
          {p?.averageRating && Number(p.averageRating) > 0 ? (
            <Ratings rating={p?.averageRating} />
          ) : null}
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 p-2">
        <Price product={p} />
        <AddToCart product={p} />
      </div>
    </Link>
  );
};
