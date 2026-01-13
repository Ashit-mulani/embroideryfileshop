import { db } from "@/lib/db/db";
import { verifyAdmin } from "@/middleware/admin-auth";
import Product from "@/models/product-model";
import { parseBody } from "@/utils/body";
import { funcHandler } from "@/utils/funcHandler";
import { errorRes, successRes } from "@/utils/response";

export const POST = funcHandler(async (req: Request): Promise<Response> => {
  const { admin, isAdmin } = await verifyAdmin();

  if (!isAdmin || !admin) {
    return errorRes("You are not an Admin", 403);
  }

  const { search } = await parseBody(req);

  if (!search) {
    return errorRes("query for search is required", 400);
  }

  await db();

  const searchRegex = new RegExp(search, "i");

  const products = await Product.find({
    $or: [
      { title: { $regex: searchRegex } },
      { slug: { $regex: searchRegex } },
    ],
  }).limit(6);

  return successRes(products, "search product fetched", 200);
});
