import { put } from "@/lib/aws/put";
import { db } from "@/lib/db/db";
import { verifyAdmin } from "@/middleware/admin-auth";
import Product from "@/models/product-model";
import { funcHandler } from "@/utils/funcHandler";
import { errorRes, successRes } from "@/utils/response";
import { getStringArray, getFiles } from "@/types/form";
import { parseFormBody } from "@/utils/body";
import { getIdFromRequest } from "@/utils/request";
import { getS3KeyFromUrl } from "@/utils/getS3KeyFromUrl";
import { del } from "@/lib/aws/del";

export const PATCH = funcHandler(async function (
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

  const imagesFiles = getFiles(formData, "images");
  const indexes = getStringArray(formData, "indexes");

  await db();

  const product = await Product.findById(id);

  if (!product) {
    return errorRes("product not found", 404);
  }

  if (imagesFiles && imagesFiles.length > 0) {
    const updatedImages = Array.isArray(product.images)
      ? [...product.images]
      : [];

    for (let i = 0; i < imagesFiles.length; i++) {
      const file = imagesFiles[i];
      let index: number | undefined = undefined;

      if (
        indexes &&
        Array.isArray(indexes) &&
        typeof indexes[i] !== "undefined"
      ) {
        const parsedIndex = parseInt(indexes[i], 10);
        if (!Number.isNaN(parsedIndex) && parsedIndex >= 0) {
          index = parsedIndex;
        }
      }

      if (typeof index === "number" && updatedImages[index]) {
        const oldKey = getS3KeyFromUrl(updatedImages[index]);
        if (oldKey) {
          await del(oldKey);
        }
      }

      const imageUrl = await put({ file }, "products");

      if (typeof index === "number") {
        updatedImages[index] = imageUrl;
      } else {
        updatedImages.push(imageUrl);
      }
    }

    product.images = updatedImages;
  }

  await product.save();

  const updateProduct = await Product.findById(product._id).populate({
    path: "categoryId",
    select: "name image",
  });

  return successRes(updateProduct, "product images updated", 200);
});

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

  const indexes = getStringArray(formData, "indexes");

  await db();

  const product = await Product.findById(id);

  if (!product) {
    return errorRes("product not found", 404);
  }

  if (indexes && Array.isArray(product.images)) {
    const uniqueSortedIndexes = [
      ...new Set(
        indexes.map((i) => parseInt(i, 10)).filter((i) => Number.isFinite(i)),
      ),
    ].sort((a, b) => b - a);
    const updatedImages = [...product.images];
    let removedAny = false;
    for (const index of uniqueSortedIndexes) {
      if (index >= 0 && index < updatedImages.length) {
        const oldKey = getS3KeyFromUrl(updatedImages[index]);
        if (oldKey) {
          await del(oldKey);
        }
        updatedImages.splice(index, 1);
        removedAny = true;
      }
    }

    if (removedAny) {
      product.images = updatedImages;
    } else {
      return errorRes("No valid image indexes to delete", 400);
    }
  } else {
    return errorRes("No image indexes provided", 400);
  }

  await product.save();

  const updateProduct = await Product.findById(product._id).populate({
    path: "categoryId",
    select: "name image",
  });

  return successRes(updateProduct, "Selected product images deleted", 200);
});
