import type { Metadata } from "next";
import { cache } from "react";
import { serverFetch } from "@/lib/server-fetch";
import Nodata from "@/components/mod/shared/Nodata";
import ProductList from "@/components/mod/shared/ProductList";
import { CategoryProductDataRes } from "@/types/route-type";
import CategoryProductSidebar from "@/components/mod/shared/CategoryProducFilterAndShort";

function buildQueryString(
  searchParams?: { [key: string]: string | string[] | undefined }
) {
  if (!searchParams || Object.keys(searchParams).length === 0) return "";

  return (
    "?" +
    Object.entries(searchParams)
      .flatMap(([key, value]) =>
        Array.isArray(value)
          ? value.map(
            (v) => `${encodeURIComponent(key)}=${encodeURIComponent(v)}`
          )
          : value
            ? `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
            : []
      )
      .join("&")
  );
}

const getCategoryData = cache(
  async (slug: string, queryString: string) => {
    return serverFetch(`/api/product/category/${slug}${queryString}`, {
      auth: "guest",
      next: { revalidate: 60 },
    }) as Promise<{ data: CategoryProductDataRes }>;
  }
);

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
}): Promise<Metadata> {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;

  const queryString = buildQueryString(resolvedSearchParams);
  const { data } = await getCategoryData(slug, queryString);
  if (!data?.category) {
    return {
      title: "Category Not Found",
      description: "The requested category does not exist.",
    };
  }

  const category = data.category;

  const title =
    category.seo?.title || `${category.name} Products |  Brand Name`; //TODO: add name
  const description =
    category.seo?.description ||
    `Buy ${category.name} products online at best prices.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: category.image ? [category.image] : [],
      type: "website",
    },
  };
}

export default async function CategoryProduct({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const { slug } = await params;

  const resolvedSearchParams = await searchParams;

  const queryString = buildQueryString(resolvedSearchParams);
  const { data } = await getCategoryData(slug, queryString);

  if (!data) {
    return (
      <Nodata
        title="Something went wrong, Failed to load data, please try later"
        back={false}
      />
    );
  }

  return (
    <div className="flex items-start">
      <CategoryProductSidebar data={data} />
      <div className="border-muted h-full flex-1 border-l">
        {data?.products && data.products.length > 0 ? (
          <ProductList products={data?.products} />
        ) : (
          <Nodata title="Product Not Found." />
        )}
      </div>
    </div>
  );
}
