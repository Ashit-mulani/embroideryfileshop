import { db } from "@/lib/db/db";
import Product from "@/models/product-model";
import { funcHandler } from "@/utils/funcHandler";
import { getIdFromRequest } from "@/utils/request";
import { errorRes, successRes } from "@/utils/response";

export const GET = funcHandler(async (req: Request): Promise<Response> => {
  const slug = getIdFromRequest(req);

  if (!slug) {
    return errorRes("Product slug is required", 400);
  }

  await db();

  const product = await Product.findOne({ slug, isActive: true })
    .select("-objectKey")
    .populate({
      path: "categoryId",
      select: "name slug image",
    });

  if (!product) {
    return errorRes("product not found for this slug", 404);
  }

  let relatedProduct = undefined;

  relatedProduct = await Product.find({
    categoryId: product.categoryId,
    isActive: true,
    _id: { $ne: product._id },
  })
    .sort({ discount: -1 })
    .limit(12);

  return successRes(
    { product, relatedProduct },
    " product fetched succesfully",
    200,
  );
});
