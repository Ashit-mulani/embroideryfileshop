import { put } from "@/lib/aws/put";
import { db } from "@/lib/db/db";
import { verifyAdmin } from "@/middleware/admin-auth";
import Category from "@/models/category-model";
import Product from "@/models/product-model";
import { funcHandler } from "@/utils/funcHandler";
import { errorRes, successRes } from "@/utils/response";
import { generateCategorySlug } from "@/utils/slug";
import { validateFields } from "@/utils/validateFields";
import {
  getString,
  getBoolean,
  getNumber,
  getFile,
  getStringArray,
  getFiles,
} from "@/types/form";
import { parseFormBody } from "@/utils/body";
import { extractObjectKeyFromUrl } from "@/utils/objectkey";

export const POST = funcHandler(async function (
  req: Request,
): Promise<Response> {
  const { admin, isAdmin } = await verifyAdmin();

  if (!isAdmin || !admin) {
    return errorRes("You are not an Admin", 403);
  }

  const formData = await parseFormBody(req);

  if (!formData) {
    return errorRes("product data is requird to create", 400);
  }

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

  validateFields({
    title,
    price,
    categoryId,
    file,
    imagesFiles,
  });

  await db();

  if (categoryId) {
    const categoryExist = await Category.findById(categoryId);
    if (!categoryExist) {
      return errorRes("category not exist", 404);
    }
  }

  const slug = generateCategorySlug(title as string);

  let objectKey: string | undefined = undefined;
  if (file) {
    const uploadedUrl = await put({ file }, "products");
    objectKey = extractObjectKeyFromUrl(uploadedUrl);
  }

  let images: string[] = [];
  if (imagesFiles && imagesFiles.length > 0) {
    images = await Promise.all(
      imagesFiles.map(
        async (imgFile) => await put({ file: imgFile }, "products"),
      ),
    );
  }

  const product = await Product.create({
    title,
    slug,
    description,
    price,
    discount: typeof discount === "number" ? discount : 0,
    categoryId,
    productDetails,
    isActive: typeof isActive === "boolean" ? isActive : true,
    keywords: Array.isArray(keywords) ? keywords : [],
    images,
    objectKey: objectKey || "",
  });

  if (!product) {
    return errorRes("Failed to create product, please try later", 500);
  }

  const newProduct = await Product.findById(product._id).populate({
    path: "categoryId",
    select: "name image",
  });

  return successRes(newProduct, "Product create successfully", 200);
});

export const GET = funcHandler(async function (
  req: Request,
): Promise<Response> {
  const { admin, isAdmin } = await verifyAdmin();

  if (!isAdmin || !admin) {
    return errorRes("You are not an Admin", 403);
  }

  const products = await Product.find({}).sort({ sortOrder: -1 }).populate({
    path: "categoryId",
    select: "name image",
  });

  if (!products) {
    return errorRes("products not found", 500);
  }

  return successRes(products, "All products fetched successfully", 200);
});
