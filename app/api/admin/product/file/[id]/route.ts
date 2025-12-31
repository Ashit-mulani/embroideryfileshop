import { db } from "@/lib/db/db";
import { verifyAdmin } from "@/middleware/admin-auth";
import Product from "@/models/product-model";
import { funcHandler } from "@/utils/funcHandler";
import { errorRes, successRes } from "@/utils/response";
import { getIdFromRequest } from "@/utils/request";
import { get } from "@/lib/aws/get";

export const GET = funcHandler(async function (
  req: Request,
): Promise<Response> {
  const { admin, isAdmin } = await verifyAdmin();

  if (!isAdmin || !admin) {
    return errorRes("You are not an Admin", 403);
  }

  const id = getIdFromRequest(req);

  if (!id) {
    return errorRes("Product ID is required", 400);
  }

  await db();

  const product = await Product.findById(id);

  if (!product) {
    return errorRes("product not found", 404);
  }

  if (!product?.objectKey) {
    return errorRes("product file not found", 404);
  }

  const url = await get(product.objectKey);

  if (!url) {
    return errorRes("File download URL not found", 404);
  }

  return successRes(url, "File download URL fetched successfully", 200);
});
