import type { Metadata } from "next";
import { cache } from "react";
import { AddtoCartTwo, BuyNow } from "@/components/mod/shared/ActionBtn";
import Feturecard from "@/components/mod/shared/Feturecard";
import Nodata from "@/components/mod/shared/Nodata";
import Price from "@/components/mod/shared/Price";
import ProductGallery from "@/components/mod/shared/ProductGallery";
import {
  SearchProductList,
} from "@/components/mod/shared/ProductList";
import Ratings from "@/components/mod/shared/Ratings";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { serverFetch } from "@/lib/server-fetch";
import { ProductDataRes } from "@/types/route-type";
import { CreditCard, Home, ShieldCheck, ShoppingBag } from "lucide-react";
import ReviewModel from "@/components/mod/shared/ReviewModel";

const getProductData = cache(async (slug: string) => {
  return serverFetch(`/api/product/${slug}`, {
    auth: "guest",
    next: { revalidate: 60 },
  }) as Promise<{ data: ProductDataRes }>;
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await getProductData(slug);

  if (!data?.product) {
    return {
      title: "Product Not Found",
      description: "The requested product does not exist.",
    };
  }

  const product = data.product;

  const title =
    (product as any).seo?.title || `${product.title} | Buy Online`;
  const description =
    (product as any).seo?.description ||
    product.description ||
    `Buy ${product.title} at best price online.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: product.images?.length ? product.images : [],
    },
  };
}

export default async function ({ params }: { params: { slug: string } }) {
  const { slug } = await params;

  const { data }: { data: ProductDataRes } = await serverFetch(
    `/api/product/${slug}`,
    {
      auth: "guest",
      cache: "no-store",
    },
  );

  if (!data) {
    return (
      <Nodata title="Something went wrong, Failed to get product, please try later" />
    );
  }

  return (
    <>
      <div className="mx-auto flex h-full w-full items-start justify-center gap-4 px-2 py-4">
        <div className="flex flex-col gap-4">
          <Breadcrumb className="ml-1">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink
                  className="cursor-pointer hover:text-blue-600"
                  href="/"
                >
                  <Home size={16} />
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink
                  className="cursor-pointer hover:text-blue-600"
                  href={`/category/${data?.product?.categoryId?.slug}`}
                >
                  {data?.product?.categoryId?.slug}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="truncate">
                  {data?.product?.slug?.slice(0, 18) + "...."}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
            {data?.product?.images && (
              <ProductGallery
                images={data?.product?.images}
                title={data?.product?.title}
              />
            )}
            <div className="flex max-w-140 flex-col gap-4 md:gap-8">
              <div>
                <h1 className="text-xl font-semibold tracking-tight text-neutral-800 md:text-2xl dark:text-neutral-200">
                  {data?.product.title}
                </h1>
                <h2 className="text-muted-foreground leading-tight font-medium tracking-tight">
                  {data?.product.description}
                </h2>
                {data?.product?.averageRating &&
                  data?.product?.averageRating > 0 ? (
                  <Ratings rating={data?.product?.averageRating} />
                ) : null}
              </div>
              <Price
                product={data?.product}
                firstText="md:text-2xl text-xl font-bold text-red-400"
                secondText="text-[13px] font-semibold"
                className="items-baseline"
              />
              <div className="flex w-full flex-wrap items-center gap-2 font-bold">
                <AddtoCartTwo product={data?.product} />
                <BuyNow product={data?.product} />
              </div>
              <div className="flex flex-col gap-4">
                <Feturecard
                  icon={<ShieldCheck size={20} />}
                  title="Genuine product"
                  subtitle="100% Genuine product, always safe to buy"
                />
                <Feturecard
                  icon={<CreditCard size={20} />}
                  title="Secure Payment"
                  subtitle="Your payment info is processed securely"
                />
                <Feturecard
                  icon={<ShoppingBag size={20} />}
                  title="One-Time Purchase"
                  subtitle="Buy once, access every time"
                />
              </div>
            </div>
          </div>
          {data?.product?.productDetails && (
            <div className="flex w-full items-center justify-center">
              <div className="max-w-4xl">
                <div
                  className="product-description"
                  dangerouslySetInnerHTML={{
                    __html: data.product.productDetails,
                  }}
                />
              </div>
            </div>
          )}
          <div className="flex flex-col items-center gap-4">
            <span className="flex items-center gap-2 text-lg font-semibold">
              Related Products
            </span>
            <SearchProductList nav={false} products={data?.relatedProduct} />
          </div>
        </div>
      </div>
    </>
  );
}
