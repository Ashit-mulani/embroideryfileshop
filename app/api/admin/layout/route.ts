import { db } from "@/lib/db/db";
import Layout from "@/models/layout-model";
import Category from "@/models/category-model";
import Product from "@/models/product-model";
import { verifyAdmin } from "@/middleware/admin-auth";
import { funcHandler } from "@/utils/funcHandler";
import { errorRes, successRes } from "@/utils/response";
import { parseFormBody } from "@/utils/body";
import { getFile, getStringArray } from "@/types/form";
import { put } from "@/lib/aws/put";
import { del } from "@/lib/aws/del";
import { getS3KeyFromUrl } from "@/utils/getS3KeyFromUrl";

export const POST = funcHandler(async (req: Request): Promise<Response> => {
  const DEFAULT_SORT: Record<string, 1 | -1> = {
    discount: -1,
    averageRating: -1,
  };

  const { admin, isAdmin } = await verifyAdmin();

  if (!isAdmin || !admin) {
    return errorRes("You are not an Admin", 403);
  }

  await db();

  const formData = await parseFormBody(req);

  const banner = getFile(formData, "banner");
  const categoriesIds = getStringArray(formData, "categoriesIds");
  const productsIds = getStringArray(formData, "productsIds");

  let url;

  let layout = await Layout.findOne();

  if (banner) {
    if (layout?.banner) {
      const oldKey = getS3KeyFromUrl(layout.banner);
      if (oldKey) {
        await del(oldKey).catch(() =>
          console.warn("Failed to delete old layout banner:", oldKey),
        );
      }
    }
    url = await put({ file: banner }, "layout");
  }

  const updateBody: Record<string, any> = {};
  if (banner) updateBody.banner = url || "";
  if (categoriesIds) updateBody.categoriesIds = categoriesIds;
  if (productsIds) updateBody.productsIds = productsIds;

  if (!layout) {
    layout = new Layout(updateBody);
    await layout.save();
  } else {
    await Layout.updateOne({}, updateBody);
    layout = await Layout.findOne();
  }

  const updatedLayout = await Layout.findOne().populate("productsIds");

  const categoryShowcase: any[] = [];

  if (updatedLayout) {
    const categories = await Category.find({
      _id: { $in: updatedLayout.categoriesIds || [] },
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
    { layout: updatedLayout, categoryShowcase },
    "layout updated successfully",
    200,
  );
});
