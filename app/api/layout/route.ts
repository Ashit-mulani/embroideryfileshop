import { db } from "@/lib/db/db";
import Category from "@/models/category-model";
import Layout from "@/models/layout-model";
import Product from "@/models/product-model";
import { funcHandler } from "@/utils/funcHandler";
import { errorRes, successRes } from "@/utils/response";

export const GET = funcHandler(async (): Promise<Response> => {
  const DEFAULT_SORT: Record<string, 1 | -1> = {
    discount: -1,
    averageRating: -1,
  };

  await db();

  const layout = await Layout.findOne();

  const categoryShowcase: any[] = [];
  let products: any = [];

  if (layout) {
    const categories = await Category.find({
      _id: { $in: layout.categoriesIds },
      isActive: true,
    }).select("name slug image");

    for (const category of categories) {
      const topProducts = await Product.find({
        categoryId: category._id,
        isActive: true,
      })
        .sort(DEFAULT_SORT)
        .limit(4)
        .select("title slug price discount images averageRating");

      categoryShowcase.push({
        category,
        products: topProducts,
      });
    }

    products = await Product.find({
      _id: { $in: layout.productsIds },
      isActive: true,
    })
      .sort(DEFAULT_SORT)
      .select("title slug price discount images averageRating")
      .populate("categoryId", "name slug image");
  }

  if (!products || (Array.isArray(products) && products.length < 30)) {
    const extraNeeded = 30 - (Array.isArray(products) ? products.length : 0);
    const otherProducts = await Product.find({
      isActive: true,
      ...(Array.isArray(products) && products.length > 0
        ? { _id: { $nin: products.map((p: any) => p._id) } }
        : {}),
    })
      .sort(DEFAULT_SORT)
      .limit(extraNeeded)
      .select("title slug price discount images averageRating categoryId")
      .populate("categoryId", "name slug image");

    if (!products) {
      products = [];
    }
    products.push(...otherProducts);
  }

  if (!products && !categoryShowcase) {
    return errorRes("smoething went wrong", 500);
  }

  return successRes(
    { banner: layout.banner, categoryShowcase, products },
    "Homepage layout fetched",
    200,
  );
});
