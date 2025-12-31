import { put } from "@/lib/aws/put";
import { db } from "@/lib/db/db";
import { verifyAdmin } from "@/middleware/admin-auth";
import Category from "@/models/category-model";
import { funcHandler } from "@/utils/funcHandler";
import { errorRes, successRes } from "@/utils/response";
import { generateCategorySlug } from "@/utils/slug";
import { validateFields } from "@/utils/validateFields";
import { getString, getBoolean, getNumber, getFile } from "@/types/form";
import { parseFormBody } from "@/utils/body";

export const POST = funcHandler(async function (
  req: Request,
): Promise<Response> {
  const { admin, isAdmin } = await verifyAdmin();

  if (!isAdmin || !admin) {
    return errorRes("You are not an Admin", 403);
  }

  const formData = await parseFormBody(req);

  const name = getString(formData, "name");
  const parentCategoryId = getString(formData, "parentCategoryId");
  const isActive = getBoolean(formData, "isActive");
  const sortOrder = getNumber(formData, "sortOrder");
  const discount = getNumber(formData, "discount");
  const seoTitle = getString(formData, "seoTitle");
  const seoDescription = getString(formData, "seoDescription");
  const image = getFile(formData, "image");

  validateFields({ name });

  await db();

  if (parentCategoryId) {
    const parentCategoryExist = await Category.findById(parentCategoryId);
    if (!parentCategoryExist) {
      return errorRes("parent category not exist", 404);
    }
  }

  const slug = generateCategorySlug(name as string);

  const seo = {
    title: seoTitle ?? "",
    description: seoDescription ?? "",
  };

  let imageUrl: string | undefined = undefined;
  if (image) {
    imageUrl = await put({ file: image }, "categories");
  }

  const category = await Category.create({
    name,
    slug,
    parentCategoryId,
    image: imageUrl || "",
    isActive: typeof isActive === "boolean" ? isActive : true,
    sortOrder: typeof sortOrder === "number" ? sortOrder : 0,
    discount: typeof discount === "number" ? discount : 0,
    seo,
  });

  if (!category) {
    return errorRes("Failed to create category, please try later", 500);
  }

  return successRes(category, "category create successfully", 200);
});

export const GET = funcHandler(async function (
  req: Request,
): Promise<Response> {
  const { admin, isAdmin } = await verifyAdmin();

  if (!isAdmin || !admin) {
    return errorRes("You are not an Admin", 403);
  }

  const categories = await Category.find({}).sort({ sortOrder: -1 }).populate({
    path: "parentCategoryId",
    select: "name image",
  });

  if (!categories) {
    return errorRes("categories not found", 500);
  }

  return successRes(categories, "All category fetched successfully", 200);
});
