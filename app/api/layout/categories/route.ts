import { db } from "@/lib/db/db";
import Category from "@/models/category-model";
import { funcHandler } from "@/utils/funcHandler";
import { errorRes, successRes } from "@/utils/response";

export const GET = funcHandler(async (): Promise<Response> => {
  await db();

  const categories = await Category.find({ isActive: true })
    .sort({ sortOrder: -1 })
    .limit(12);

  if (!categories) {
    errorRes("failed to fetch categories", 500);
  }

  return successRes({ categories }, "categories fetched successfully", 200);
});
