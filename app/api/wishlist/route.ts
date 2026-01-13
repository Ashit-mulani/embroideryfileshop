import { db } from "@/lib/db/db";
import WishList from "@/models/wishlist-model";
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

  const wishList = await WishList.findOne({ userId }).populate({
    path: "productIds",
    select: PRODUCT_POPULATE_FIELDS,
  });

  if (!wishList) {
    return errorRes("wishList not found", 404);
  }

  return successRes(wishList, "WishList fetched successfully", 200);
});
