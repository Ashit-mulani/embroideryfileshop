import { db } from "@/lib/db/db";
import Category from "@/models/category-model";
import Layout from "@/models/layout-model";
import Product from "@/models/product-model";
import { funcHandler } from "@/utils/funcHandler";
import { errorRes, successRes } from "@/utils/response";

export const GET = funcHandler(async (req: Request): Promise<Response> => {
  const DEFAULT_SORT: Record<string, 1 | -1> = {
    discount: -1,
    averageRating: -1,
  };

  await db();

  const layout = await Layout.findOne().populate("productsIds");

  const categoryShowcase: any[] = [];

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
  }

  return successRes(
    { layout, categoryShowcase },
    "Homepage layout fetched",
    200,
  );
});
