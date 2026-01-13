import { db } from "@/lib/db/db";
import Order from "@/models/order-model";
import { parseBody } from "@/utils/body";
import { getAccessToken } from "@/utils/cookies";
import { funcHandler } from "@/utils/funcHandler";
import { getIdFromRequest } from "@/utils/request";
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

  await db();

  const order = await Order.findOne({ _id: id, userId });

  if (!order) {
    return errorRes("Order not found", 404);
  }

  return successRes(order, "Order fetched successfully", 201);
});

export const PUT = funcHandler(async (req: Request): Promise<Response> => {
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

  const { status } = await parseBody(req);

  await db();

  const order = await Order.findOneAndUpdate(
    { _id: id, userId },
    { status },
    { new: true },
  );

  if (!order) {
    return errorRes("Order not found", 404);
  }

  return successRes(order, "Order status chnaged successfully", 201);
});
