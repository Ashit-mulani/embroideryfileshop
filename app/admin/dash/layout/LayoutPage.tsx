"use client";

import Header from "@/components/mod/admin/dash/Header";
import LayoutCard from "@/components/mod/admin/dash/layout/LayoutCard";
import { SearchProductList } from "@/components/mod/shared/ProductList";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/lib/providers/redux-provider";
import { setAdminLayout } from "@/lib/store/slice/admin/layout-slice";
import { LayoutDataRes } from "@/types/route-type";
import { GalleryVerticalEnd, Pencil } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

const LayoutPage = ({ data }: { data: LayoutDataRes }) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setAdminLayout(data));
  }, []);

  const { layout } = useAppSelector((state) => state.adminLayout);

  return (
    <div className="flex flex-col gap-2">
      <div className="bg-background sticky top-13 z-20 flex flex-col justify-between py-2 pb-4">
        <div className="flex w-full items-center justify-between gap-2">
          <Header title="Layout" icon={<GalleryVerticalEnd />} />
          {layout && (
            <LayoutCard layout={layout}>
              <span>
                <Button size="sm" className="gap-2">
                  <Pencil /> Edit
                </Button>
              </span>
            </LayoutCard>
          )}
        </div>
      </div>
      <main>
        {layout?.layout?.banner && (
          <section className="relative w-full">
            <img
              src={layout?.layout?.banner}
              alt={"name"}
              className="w-full object-cover object-top"
            />
            <div className="from-background pointer-events-none absolute right-0 bottom-0 left-0 h-[40%] bg-gradient-to-t to-transparent" />
          </section>
        )}
        {layout?.categoryShowcase && (
          <section className="grid grid-cols-2 gap-4 p-2 sm:grid-cols-2 md:p-4 lg:grid-cols-3">
            {layout.categoryShowcase?.map((showcase) => {
              if (!showcase?.products || showcase.products.length === 0) {
                return null;
              }
              return (
                <div
                  key={showcase?.category?._id || showcase?.category?.slug}
                  className="flex flex-wrap gap-2 overflow-hidden rounded-lg border bg-white p-2 shadow-xs"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex gap-2">
                      <Avatar className="size-5">
                        <AvatarImage src={showcase?.category?.image} />
                        <AvatarFallback>
                          {showcase?.category?.name?.slice(0, 1).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <h2 className="flex truncate text-sm font-semibold">
                        {showcase?.category?.name || "product may you like"}
                      </h2>
                    </div>
                    <div className="grid grid-cols-2 sm:gap-2">
                      {showcase?.products.slice(0, 4).map((p) => (
                        <Link
                          href={`/product/${p.slug}`}
                          key={p?._id || p?.slug}
                          className="flex cursor-pointer flex-col gap-2 rounded-lg border border-neutral-500/0 p-2 hover:border-neutral-500/10 hover:shadow-xl"
                        >
                          <div className="flex aspect-square flex-wrap overflow-hidden rounded-lg">
                            <img
                              className="h-full w-full object-cover"
                              src={p?.images?.[0]}
                              alt={p?.title}
                            />
                          </div>
                          <p className="line-clamp-2 text-xs leading-3.5 font-medium tracking-tight">
                            {p?.title}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </section>
        )}
        <section className="flex flex-col gap-4 p-2 md:p-4">
          <h2 className="truncate px-1 text-lg font-semibold">
            Recommended Products by Us
          </h2>
          <SearchProductList
            nav={false}
            products={layout?.layout?.productsIds}
          />
        </section>
      </main>
    </div>
  );
};

export default LayoutPage;
