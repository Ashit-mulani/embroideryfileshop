import { db } from "@/lib/db/db";
import Product from "@/models/product-model";
import WishList from "@/models/wishlist-model";
import { funcHandler } from "@/utils/funcHandler";
import { getIdFromRequest } from "@/utils/request";
import { errorRes, successRes } from "@/utils/response";
import { getAccessToken } from "@/utils/cookies";
import { verifyAccessToken } from "@/utils/token";

const PRODUCT_POPULATE_FIELDS = "_id slug title price discount images isActive";

export const POST = funcHandler(async (req: Request): Promise<Response> => {
  const token = await getAccessToken();
  if (!token) {
    return errorRes("Unauthorized: No access token", 401);
  }

  const id = getIdFromRequest(req);
  if (!id) return errorRes("Id is required in path", 400);

  let decoded: any;
  try {
    decoded = verifyAccessToken(token);
  } catch {
    return errorRes("Unauthorized: Invalid access token", 401);
  }

  if (!decoded) {
    return errorRes("Unauthorized: No Data of User", 401);
  }

  const userId = decoded._id || decoded.id;

  await db();

  const product = await Product.findById(id);
  if (!product) {
    return errorRes("Product not found", 404);
  }

  let wishList = await WishList.findOne({ userId });
  if (!wishList) {
    wishList = await WishList.create({
      userId,
      productIds: [product._id],
    });
  } else {
    const exists = wishList.productIds.some(
      (prodId: any) => prodId && prodId.equals(product._id),
    );
    if (exists) {
      const populatedWishList = await wishList.populate({
        path: "productIds",
        select: PRODUCT_POPULATE_FIELDS,
      });
      return successRes(populatedWishList, "Product already in wishlist", 200);
    }
    wishList.productIds.push(product._id);
    await wishList.save();
  }

  const populatedWishList = await wishList.populate({
    path: "productIds",
    select: PRODUCT_POPULATE_FIELDS,
  });

  return successRes(populatedWishList, "Product added to wishlist", 200);
});

export const PUT = funcHandler(async (req: Request): Promise<Response> => {
  const token = await getAccessToken();
  if (!token) {
    return errorRes("Unauthorized: No access token", 401);
  }

  const id = getIdFromRequest(req);
  if (!id) return errorRes("Id is required in path", 400);

  let decoded: any;
  try {
    decoded = verifyAccessToken(token);
  } catch {
    return errorRes("Unauthorized: Invalid access token", 401);
  }

  if (!decoded) {
    return errorRes("Unauthorized: No Data of User", 401);
  }

  const userId = decoded._id || decoded.id;

  await db();

  const wishList = await WishList.findOne({ userId });
  if (!wishList) {
    return errorRes("Wishlist not found", 404);
  }

  const originalLength = wishList.productIds.length;
  wishList.productIds = wishList.productIds.filter(
    (prodId: any) => prodId && !prodId.equals(id),
  );

  if (wishList.productIds.length === originalLength) {
    return errorRes("Product not found in wishlist", 404);
  }

  await wishList.save();

  return successRes({}, "Product removed from wishlist", 200);
});
