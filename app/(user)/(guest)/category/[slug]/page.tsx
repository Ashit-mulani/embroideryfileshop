import { serverFetch } from "@/lib/server-fetch";
import Nodata from "@/components/mod/shared/Nodata";
import ProductList from "@/components/mod/shared/ProductList";
import { CategoryProductDataRes } from "@/types/route-type";
import CategoryProductSidebar from "@/components/mod/shared/CategoryProducFilterAndShort";

export default async function CategoryProduct({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const { slug } = await params;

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

  const { data }: { data: CategoryProductDataRes } = await serverFetch(
    `/api/product/category/${slug}${queryString}`,
    {
      auth: "guest",
      cache: "no-store",
    },
  );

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
