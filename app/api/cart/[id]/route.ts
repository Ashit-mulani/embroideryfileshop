import { db } from "@/lib/db/db";
import Product from "@/models/product-model";
import Cart from "@/models/cart-model";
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

  let cart = await Cart.findOne({ userId });

  if (!cart) {
    cart = await Cart.create({
      userId,
      productIds: [product._id],
    });
  } else {
    const exists = cart.productIds.some(
      (prodId: any) => prodId && prodId.equals(product._id),
    );
    if (exists) {
      const populatedCart = await cart.populate({
        path: "productIds",
        select: PRODUCT_POPULATE_FIELDS,
      });
      return successRes(populatedCart, "Product already in cart", 200);
    }
    cart.productIds.push(product._id);
    await cart.save();
  }

  const populatedCart = await cart.populate({
    path: "productIds",
    select: PRODUCT_POPULATE_FIELDS,
  });

  return successRes(populatedCart, "Product added to cart", 200);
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

  const cart = await Cart.findOne({ userId });
  if (!cart) {
    return errorRes("Cart not found", 404);
  }

  const originalLength = cart.productIds.length;
  cart.productIds = cart.productIds.filter(
    (prodId: any) => prodId && !prodId.equals(id),
  );

  if (cart.productIds.length === originalLength) {
    return errorRes("Product not found in cart", 404);
  }

  await cart.save();

  return successRes({}, "Product removed from cart", 200);
});
