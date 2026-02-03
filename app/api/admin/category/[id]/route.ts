import { put } from "@/lib/aws/put";
import { del } from "@/lib/aws/del"
import { db } from "@/lib/db/db";
import { verifyAdmin } from "@/middleware/admin-auth";
import Category from "@/models/category-model";
import { getBoolean, getFile, getNumber, getString } from "@/types/form";
import { parseFormBody } from "@/utils/body";
import { funcHandler } from "@/utils/funcHandler";
import { getIdFromRequest } from "@/utils/request";
import { errorRes, successRes } from "@/utils/response";
import { generateCategorySlug } from "@/utils/slug";
import { validateFields } from "@/utils/validateFields";
import { getS3KeyFromUrl } from "@/utils/getS3KeyFromUrl";

export const PUT = funcHandler(async function (
  req: Request,
): Promise<Response> {
  const { admin, isAdmin } = await verifyAdmin();
  if (!isAdmin || !admin) {
    return errorRes("You are not an Admin", 403);
  }

  const id = getIdFromRequest(req);
  if (!id) {
    return errorRes("Category ID is required", 400);
  }

  const formData = await parseFormBody(req);

  // Typed fields
  const name = getString(formData, "name");
  const parentCategoryId = getString(formData, "parentCategoryId");
  const isActive = getBoolean(formData, "isActive");
  const sortOrder = getNumber(formData, "sortOrder");
  const discount = getNumber(formData, "discount");
  const seoTitle = getString(formData, "seoTitle");
  const seoDescription = getString(formData, "seoDescription");
  const image = getFile(formData, "image");

  if (name) {
    validateFields({ name });
  }

  await db();

  const category = await Category.findById(id);
  if (!category) {
    return errorRes("Category not found", 404);
  }

  // Parent category
  if (parentCategoryId) {
    const parentExists = await Category.exists({ _id: parentCategoryId });
    if (!parentExists) {
      return errorRes("Parent category does not exist", 404);
    }
    category.parentCategoryId = parentCategoryId;
  }

  // Name + slug
  if (name) {
    category.name = name;
    category.slug = generateCategorySlug(name);
  }

  // Image upload
  if (image) {
    if (category.image) {
      const oldKey = getS3KeyFromUrl(category.image)
      if (oldKey) {
        await del(oldKey)
      }
    }
    const imageUrl = await put({ file: image }, "categories");
    if (!imageUrl) {
      return errorRes("Failed to upload image", 500);
    }
    category.image = imageUrl;
  }

  // Optional fields
  if (typeof isActive === "boolean") category.isActive = isActive;
  if (typeof sortOrder === "number") category.sortOrder = sortOrder;
  if (typeof discount === "number") category.discount = discount;

  // SEO
  if (seoTitle || seoDescription) {
    category.seo = {
      title: seoTitle ?? category.seo?.title ?? "",
      description: seoDescription ?? category.seo?.description ?? "",
    };
  }

  await category.save();

  return successRes(category, "Category updated successfully", 200);
});

export const DELETE = funcHandler(async function (
  req: Request,
): Promise<Response> {
  const { admin, isAdmin } = await verifyAdmin();

  if (!isAdmin || !admin) {
    return errorRes("You are not an Admin", 403);
  }

  const id = getIdFromRequest(req);
  if (!id) {
    return errorRes("Category ID is required", 400);
  }

  await db();

  const category = await Category.findByIdAndDelete(id);

  if (!category) {
    return errorRes("Category not found", 404);
  }

  if (category.image) {
    const oldKey = getS3KeyFromUrl(category.image)
    if (oldKey) {
      await del(oldKey)
    }
  }

  return successRes(null, "Category deleted successfully", 200);
});

export const GET = funcHandler(async function (
  req: Request,
): Promise<Response> {
  const { admin, isAdmin } = await verifyAdmin();

  if (!isAdmin || !admin) {
    return errorRes("You are not an Admin", 403);
  }

  const id = getIdFromRequest(req);

  if (!id) {
    return errorRes("Category ID is required", 400);
  }

  await db();

  const categories = await Category.find({
    parentCategoryId: id,
  });

  if (!categories) {
    return errorRes("Category not found", 404);
  }

  return successRes(categories, "child category fetched successfully", 200);
});
