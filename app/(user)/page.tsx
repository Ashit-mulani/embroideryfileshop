import Nodata from "@/components/mod/shared/Nodata";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { serverFetch } from "@/lib/server-fetch";
import Link from "next/link";
import type { Metadata } from "next";
import { LayoutDataRes } from "@/types/route-type";
import { SearchProductList } from "@/components/mod/shared/ProductList";
import { name } from "@/utils/const";
import Image from "next/image";

export const metadata: Metadata = {
  title: `${name}`,
  description: "Browse and download premium digital designs for embroidery and printing. High-quality, machine-ready files for your next creative project. Instant access to the best patterns and logos.",
};

export default async function page() {
  const { data }: { data: LayoutDataRes } = await serverFetch("/api/layout", {
    auth: "guest",
    cache: "no-store",
  });

  if (!data) {
    return (
      <Nodata
        title="Something went wrong, Failed to load homepage layout, please try later"
        back={false}
      />
    );
  }

  return (
    <main>
      {data?.layout?.banner && (
        <section className="relative w-full h-auto min-h-[160px]">
          {data.layout.banner && (
            <Image
              src={data.layout.banner}
              alt={name}
              width={1600}
              height={400}
              priority
              className="object-cover w-full h-full min-h-[160px]"
              style={{ minHeight: 160 }}
              unoptimized={false}
            />
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-background to-transparent" />
        </section>
      )}

      {data?.categoryShowcase && (
        <section className="grid grid-cols-2 gap-4 p-2 sm:grid-cols-2 md:p-4 lg:grid-cols-3">
          {data.categoryShowcase?.map((showcase) => {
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
                        {showcase?.category?.name
                          ?.slice(0, 1)
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <h2 className="flex truncate text-sm font-semibold">
                      {showcase?.category?.name || "product may you like"}
                    </h2>
                  </div>
                  <div className="grid grid-cols-2 sm:gap-2">
                    {showcase?.products.slice(0, 4).map((p) => (
                      <Link
                        href={`/product/${p?.slug}`}
                        key={p?._id || p?.slug}
                        className="flex cursor-pointer flex-col gap-2 rounded-lg border border-neutral-500/0 p-2 hover:border-neutral-500/10 hover:shadow-xl"
                      >
                        <div className="flex aspect-square flex-wrap overflow-hidden rounded-lg relative">
                          {p?.images?.[0] ? (
                            <Image
                              src={p.images[0]}
                              alt={p?.title || "Product Image"}
                              fill
                              sizes="(max-width: 768px) 50vw, 22vw"
                              className="h-full w-full object-cover"
                              style={{ objectFit: "cover" }}
                            />
                          ) : (
                            <div className="h-full w-full bg-gray-100" />
                          )}
                        </div>
                        <p className="line-clamp-2 tracking-wide text-xs leading-3.5 font-medium">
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
        <SearchProductList nav={false} products={data?.layout?.productsIds} />
      </section>
    </main>
  );
}
