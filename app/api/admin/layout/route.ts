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

export const POST = funcHandler(async (req: Request): Promise<Response> => {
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

  if (banner) {
    url = await put({ file: banner }, "layout");
  }

  const updateBody: Record<string, any> = {};
  if (banner) updateBody.banner = url || "";
  if (categoriesIds && categoriesIds.length > 0)
    updateBody.categoriesIds = categoriesIds;
  if (productsIds && productsIds.length > 0)
    updateBody.productsIds = productsIds;

  let layout = await Layout.findOne();

  if (!layout) {
    layout = new Layout(updateBody);
    await layout.save();
  } else {
    await Layout.updateOne({}, updateBody);
  }

  const updatedLayout = await Layout.findOne();

  return successRes(updatedLayout, "layout updated successfully", 200);
});
