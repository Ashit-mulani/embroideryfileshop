import { put } from "@/lib/aws/put";
import { db } from "@/lib/db/db";
import { verifyAdmin } from "@/middleware/admin-auth";
import Category from "@/models/category-model";
import Product from "@/models/product-model";
import { funcHandler } from "@/utils/funcHandler";
import { errorRes, successRes } from "@/utils/response";
import { generateCategorySlug } from "@/utils/slug";
import {
  getString,
  getBoolean,
  getNumber,
  getFile,
  getStringArray,
  getFiles,
} from "@/types/form";
import { parseFormBody } from "@/utils/body";
import { getIdFromRequest } from "@/utils/request";
import { extractObjectKeyFromUrl } from "@/utils/objectkey";

export const PUT = funcHandler(async function (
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

  const formData = await parseFormBody(req);

  // Fields for update
  const title = getString(formData, "title");
  const description = getString(formData, "description");
  const price = getNumber(formData, "price");
  const discount = getNumber(formData, "discount");
  const categoryId = getString(formData, "categoryId");
  const productDetails = getString(formData, "productDetails");
  const isActive = getBoolean(formData, "isActive");
  const keywords = getStringArray(formData, "keywords");
  const file = getFile(formData, "file");
  const imagesFiles = getFiles(formData, "images");

  await db();

  const product = await Product.findById(id);

  if (!product) {
    return errorRes("Product not found", 404);
  }

  if (categoryId) {
    const categoryExist = await Category.findById(categoryId);
    if (!categoryExist) {
      return errorRes("category not exist", 404);
    }
    product.categoryId = categoryId;
  }

  if (title) {
    product.title = title;
    product.slug = generateCategorySlug(title);
  }

  if (typeof description === "string") {
    product.description = description;
  }

  if (typeof price === "number") {
    product.price = price;
  }

  if (typeof discount === "number") {
    product.discount = discount;
  }

  if (typeof productDetails === "string") {
    product.productDetails = productDetails;
  }

  if (typeof isActive === "boolean") {
    product.isActive = isActive;
  }

  if (Array.isArray(keywords)) {
    product.keywords = keywords;
  }

  if (file) {
    const objectKeyUrl = await put({ file }, "products");
    if (!objectKeyUrl) {
      return errorRes("Failed to upload main file", 500);
    }
    const objectKey = extractObjectKeyFromUrl(objectKeyUrl);
    product.objectKey = objectKey;
  }

  if (imagesFiles && imagesFiles.length > 0) {
    const images = await Promise.all(
      imagesFiles.map(
        async (imgFile) => await put({ file: imgFile }, "products"),
      ),
    );
    product.images = images;
  }

  await product.save();

  return successRes(product, "Product updated successfully", 200);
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
    return errorRes("product ID is required", 400);
  }

  await db();

  const product = await Product.findByIdAndDelete(id);

  if (!product) {
    return errorRes("product not found", 404);
  }

  return successRes(null, "product deleted successfully", 200);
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
    return errorRes("Product ID is required", 400);
  }

  await db();

  const product = await Product.findById(id);

  if (!product) {
    return errorRes("product not found", 404);
  }

  return successRes(product, "product fetched successfully", 200);
});
