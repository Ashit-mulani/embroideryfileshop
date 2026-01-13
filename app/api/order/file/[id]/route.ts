import { get } from "@/lib/aws/get";
import { db } from "@/lib/db/db";
import Order from "@/models/order-model";
import Product from "@/models/product-model";
import { getAccessToken } from "@/utils/cookies";
import { funcHandler } from "@/utils/funcHandler";
import { getIdFromRequest, getQuery } from "@/utils/request";
import { errorRes, successRes } from "@/utils/response";
import { verifyAccessToken } from "@/utils/token";

export const GET = funcHandler(async (req: Request): Promise<Response> => {
  const id = await getIdFromRequest(req);

  if (!id) {
    return errorRes("orderId is Required", 400);
  }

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

  const { productId } = await getQuery(req);

  if (!productId) {
    return errorRes("product id is required", 400);
  }

  await db();

  const order = await Order.findOne({
    _id: id,
    userId,
  });

  if (!order) {
    return errorRes("order not found", 404);
  }

  if (order.status !== "SUCCESS") {
    return errorRes(
      "Payment not completed. You can download the file after the payment is successful.",
      400,
    );
  }

  const isProductIdInOrder = order.productIds.find(
    (_id: any) => _id.toString() == productId,
  );

  if (!isProductIdInOrder) {
    return errorRes("product is not included in this order", 403);
  }

  const product = await Product.findById(isProductIdInOrder);

  if (!product) {
    return errorRes("Product not found", 404);
  }

  const url = await get(product?.objectKey);

  if (!url) {
    return errorRes("product file not found", 404);
  }

  return successRes(url, "file download url fetched", 200);
});
