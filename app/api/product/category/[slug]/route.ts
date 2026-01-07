import { db } from "@/lib/db/db";
import Category from "@/models/category-model";
import Product from "@/models/product-model";
import { funcHandler } from "@/utils/funcHandler";
import { getIdFromRequest, getQuery } from "@/utils/request";
import { errorRes, successRes } from "@/utils/response";

const ALLOWED_SORT_KEYS = [
  "price",
  "discount",
  "createdAt",
  "averageRating",
  "minPrice",
  "maxPrice",
];

export const GET = funcHandler(async (req: Request): Promise<Response> => {
  const query = getQuery(req);

  const slug = getIdFromRequest(req);

  if (!slug) {
    return errorRes("Category slug is required", 400);
  }

  if (!query) {
    return errorRes("Search search is required", 400);
  }

  const sortObj: Record<string, 1 | -1> = {};

  for (const key of ALLOWED_SORT_KEYS) {
    if (query[key] && (query[key] === "1" || query[key] === "-1")) {
      sortObj[key] = parseInt(query[key] as string) as 1 | -1;
    }
  }

  let priceFilter: Record<string, any> = {};

  if (query.minPrice || query.maxPrice) {
    priceFilter.price = {};

    if (query.minPrice) {
      priceFilter.price.$gte = Number(query.minPrice);
    }

    if (query.maxPrice) {
      priceFilter.price.$lte = Number(query.maxPrice);
    }
  }

  let discountFilter: Record<string, any> = {};

  if (query.minDiscount) {
    discountFilter.discount = { $gte: parseInt(query.minDiscount as string) };
  }

  await db();

  const category = await Category.findOne({ slug });

  if (!category) {
    return errorRes("category not found", 404);
  }

  const chiledCategories = await Category.find({
    parentCategoryId: category._id,
    isActive: true,
  });

  const products = await Product.find({
    categoryId: category._id,
    isActive: true,
    ...priceFilter,
    ...discountFilter,
  })
    .limit(40)
    .sort(sortObj);

  if (!products) {
    errorRes("failed to fetch products", 500);
  }

  const stats = await Product.aggregate([
    {
      $match: {
        isActive: true,
        categoryId: category._id,
      },
    },
    {
      $group: {
        _id: null,
        minPrice: { $min: "$price" },
        maxPrice: { $max: "$price" },
        maxDiscount: {
          $max: {
            $cond: [{ $gt: ["$discount", 0] }, "$discount", 0],
          },
        },
      },
    },
  ]);

  const roundDown = (n: number) => Math.floor(n / 100) * 100;
  const roundUp = (n: number) => Math.ceil(n / 100) * 100;

  const statResult = stats[0] || {};
  const minPrice = roundDown(statResult.minPrice ?? 0);
  const maxPrice = roundUp(statResult.maxPrice ?? 0);
  const maxDiscount = statResult.maxDiscount ?? 0;

  return successRes(
    {
      category,
      chiledCategories,
      products,
      price: { minPrice, maxPrice },
      discount: {
        max: maxDiscount,
      },
    },
    `products fetched successfully for ${slug}`,
    200,
  );
});
