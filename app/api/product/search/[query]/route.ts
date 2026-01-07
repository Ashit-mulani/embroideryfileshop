import { db } from "@/lib/db/db";
import Product from "@/models/product-model";
import { funcHandler } from "@/utils/funcHandler";
import { getIdFromRequest, getQuery } from "@/utils/request";
import { errorRes, successRes } from "@/utils/response";

const MAX = 50;

const ALLOWED_SORT_KEYS = ["price", "discount", "createdAt", "averageRating"];

export const GET = funcHandler(async (req: Request): Promise<Response> => {
  let search = getIdFromRequest(req);

  const query = getQuery(req);

  if (!search) {
    return errorRes("Search search is required", 400);
  }

  await db();

  search = search.toLowerCase().trim();

  const searchRegex = new RegExp(search, "i");

  const sortObj: Record<string, 1 | -1> = {};

  for (const key of ALLOWED_SORT_KEYS) {
    if (query[key] && (query[key] === "1" || query[key] === "-1")) {
      sortObj[key] = parseInt(query[key] as string) as 1 | -1;
    }
  }

  const products = await Product.find({
    isActive: true,
    $or: [
      { title: { $regex: searchRegex } },
      { description: { $regex: searchRegex } },
      { slug: { $regex: searchRegex } },
    ],
  })
    .sort(sortObj)
    .limit(MAX)
    .populate("categoryId", "name slug image");

  const seenIds = new Set(products.map((p: any) => p._id.toString()));

  let relatedAddon: any[] = [];
  let addon: any[] = [];

  if (products.length > 0 && products.length < MAX) {
    relatedAddon = await Product.find({
      isActive: true,
      categoryId: products[0].categoryId,
      _id: { $nin: Array.from(seenIds) },
    })
      .sort(sortObj)
      .limit(MAX - products.length)
      .populate("categoryId", "name slug image");

    for (const p of relatedAddon) {
      seenIds.add(p._id.toString());
    }
  }

  if (products.length + relatedAddon.length < MAX) {
    addon = await Product.find({
      isActive: true,
      _id: {
        $nin: Array.from(seenIds),
      },
    })
      .sort(sortObj)
      .limit(MAX - products.length - relatedAddon.length)
      .populate("categoryId", "name slug image");

    for (const p of addon) {
      seenIds.add(p._id.toString());
    }
  }

  const allProducts: any[] = [...products, ...relatedAddon, ...addon].slice(
    0,
    MAX,
  );

  const categoryMap = new Map<string, any>();
  for (const product of allProducts) {
    if (product.categoryId && product.categoryId._id) {
      const catId = product.categoryId._id.toString();
      if (!categoryMap.has(catId)) {
        categoryMap.set(catId, {
          _id: product.categoryId._id,
          name: product.categoryId.name,
          slug: product.categoryId.slug,
          image: product.categoryId.image,
        });
      }
    }
  }

  const categories = Array.from(categoryMap.values()).slice(0, 5);

  return successRes(
    { products: allProducts, categories },
    `${allProducts.length} products fetched successfully`,
    200,
  );
});
