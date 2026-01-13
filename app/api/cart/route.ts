import { db } from "@/lib/db/db";
import Cart from "@/models/cart-model";
import { getAccessToken } from "@/utils/cookies";
import { funcHandler } from "@/utils/funcHandler";
import { errorRes, successRes } from "@/utils/response";
import { verifyAccessToken } from "@/utils/token";

const PRODUCT_POPULATE_FIELDS = "_id slug title price discount images isActive";

export const GET = funcHandler(async (req: Request): Promise<Response> => {
  const token = await getAccessToken();
  if (!token) {
    return errorRes("Unauthorized: No access token", 401);
  }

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

  const cart = await Cart.findOne({ userId }).populate({
    path: "productIds",
    select: PRODUCT_POPULATE_FIELDS,
  });

  if (!cart) {
    return errorRes("Cart not found", 404);
  }

  return successRes(cart, "Cart fetched successfully", 200);
});
