import { db } from "@/lib/db/db";
import Order from "@/models/order-model";
import Product from "@/models/product-model";
import { parseBody } from "@/utils/body";
import { getAccessToken } from "@/utils/cookies";
import { getExchangeRate, validateCurrency } from "@/utils/currency";
import { funcHandler } from "@/utils/funcHandler";
import { getDiscountedPrice } from "@/utils/getPrice";
import { errorRes, successRes } from "@/utils/response";
import { verifyAccessToken } from "@/utils/token";
import { validateFields } from "@/utils/validateFields";
import { payPal } from "@/lib/services/PayPal";
import { getQuery } from "@/utils/request";

export const POST = funcHandler(async (req: Request): Promise<Response> => {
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

  if (!userId) {
    return errorRes("Unauthorized: No Data of User", 401);
  }

  const { productIds, currency: curr, isFromCart } = await parseBody(req);

  validateFields({ products: productIds, currency: curr });

  if (!productIds || !Array.isArray(productIds) || productIds.length === 0) {
    return errorRes("product is required to create order", 400);
  }

  let currency = curr || "USD";

  if (curr) {
    try {
      currency = validateCurrency(currency);
    } catch (err: any) {
      currency = "USD";
    }
  }

  await db();

  const products = await Product.find({
    _id: { $in: productIds },
  });

  if (!products || !Array.isArray(products) || products.length === 0) {
    return errorRes("Selected products not found", 404);
  }

  if (products.length !== productIds.length) {
    return errorRes("Some products are invalid or inactive", 400);
  }

  const subtotalUSD = products.reduce(
    (sum, p) => sum + (typeof p.price === "number" ? p.price : 0),
    0
  );

  if (subtotalUSD <= 0) {
    return errorRes("Invalid subtotal", 400);
  }

  const discountPercent =
    products.length === 1
      ? products[0].discount || 0
      : Number(
        (
          products.reduce(
            (sum, p) => sum + (p.price * (p.discount || 0)) / 100,
            0
          ) / subtotalUSD
        ).toFixed(4)
      ) * 100;

  const totalUSD = Number(
    (subtotalUSD - (subtotalUSD * discountPercent) / 100).toFixed(2)
  );

  if (totalUSD <= 0) {
    return errorRes("Invalid total price", 400);
  }

  let exchangeRate = 1;
  let subtotal = subtotalUSD;
  let total = totalUSD;

  if (currency !== "USD") {
    exchangeRate = await getExchangeRate("USD", currency);
    subtotal = Number((subtotalUSD * exchangeRate).toFixed(2));
    total = Number((totalUSD * exchangeRate).toFixed(2));
  }

  if (total <= 0) {
    return errorRes("Invalid converted total", 400);
  }

  const order = await Order.create({
    userId,
    productIds,
    currency,
    subtotal,
    discount: Number(discountPercent.toFixed(2)),
    total,
    isFromCart: Boolean(isFromCart),
  });

  if (!order) {
    return errorRes("failed to create order, try later", 500);
  }

  if (order.total <= 0) {
    return errorRes("Invalid order price", 400);
  }

  const paypalOrder = await payPal.createOrder({
    amount: Number(order.total),
    currency: order.currency,
    referenceId: order._id.toString(),
  });


  order.paypal = { orderId: paypalOrder.orderId };

  try {
    await order.save();
  } catch (error) {
    return errorRes("failed to save order, try later", 500);
  }

  return successRes(
    {
      orderId: order._id,
      currency: order.currency,
      paypalOrderId: paypalOrder.orderId,
      order,
    },
    "order created successfully",
    201,
  );
});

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
  if (!userId) {
    return errorRes("Unauthorized: No Data of User", 401);
  }

  const { year: yearParam } = await getQuery(req);

  let query: any = {
    userId,
    status: { $ne: "CREATED" },
  };

  if (yearParam) {
    const parsedYear = parseInt(String(yearParam), 10);
    if (!isNaN(parsedYear)) {
      const startDate = new Date(parsedYear, 0, 1, 0, 0, 0, 0);
      const endDate = new Date(parsedYear + 1, 0, 1, 0, 0, 0, 0);
      query.createdAt = { $gte: startDate, $lt: endDate };
    }
  } else {
    const today = new Date();
    const last30Days = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
    query.createdAt = { $gte: last30Days, $lte: today };
  }

  const orders = await Order.find(query).sort({ createdAt: -1 }).populate({
    path: "productIds",
    select: "title slug images",
  });

  if (!orders) {
    return errorRes("order not found", 404);
  }

  return successRes(orders, "orders fetched successfully", 200);
});
