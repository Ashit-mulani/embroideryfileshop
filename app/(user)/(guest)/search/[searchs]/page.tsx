import type { Metadata } from "next";
import Nodata from "@/components/mod/shared/Nodata";
import { SearchProductList } from "@/components/mod/shared/ProductList";
import { serverFetch } from "@/lib/server-fetch";
import { CategorySlice, ProductSlice } from "@/types/slice-type";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Search`,
    description: `Search results"`,
    openGraph: {
      title: `Search"`,
      description: `Find results matching from our products and categories.`,
      type: "website",
    },
  };
}

export default async function Search({
  params,
  searchParams,
}: {
  params: { searchs: string };
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const { searchs } = await params;
  const resolvedSearchParams = await searchParams;

  const queryString =
    resolvedSearchParams && Object.keys(resolvedSearchParams).length > 0
      ? "?" +
      Object.entries(resolvedSearchParams)
        .map(([key, value]) => {
          if (Array.isArray(value)) {
            return value
              .map(
                (v) => `${encodeURIComponent(key)}=${encodeURIComponent(v)}`,
              )
              .join("&");
          } else if (typeof value !== "undefined") {
            return `${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
          }
          return "";
        })
        .filter(Boolean)
        .join("&")
      : "";

  const {
    data,
  }: {
    data: {
      products?: ProductSlice[];
      categories?: CategorySlice[];
    };
  } = await serverFetch(`/api/product/search/${searchs}${queryString}`, {
    auth: "guest",
    cache: "no-store",
  });

  if (!data) {
    return (
      <Nodata
        title="Something went wrong, Failed to load data, please try later"
        back={false}
      />
    );
  }

  return (
    <div>
      <SearchProductList
        products={data?.products}
        categories={data?.categories}
      />
    </div>
  );
}
