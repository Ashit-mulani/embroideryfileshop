import Order from "@/models/order-model";
import Cart from "@/models/cart-model";
import { sendPurchaseSuccessInfo } from "@/lib/services/sendEmail";
import User from "@/models/user-model";

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();

    const event = await JSON.parse(rawBody);

    const paypalOrderId =
      event.resource?.supplementary_data?.related_ids?.order_id;

    if (!paypalOrderId) {
      return new Response("No PayPal order id", { status: 400 });
    }

    const order = await Order.findOne({
      "paypal.orderId": paypalOrderId,
    }).populate({
      path: "productIds",
      select: "title slug"
    });


    if (!order) {
      return new Response("Order not found", { status: 404 });
    }

    if (event.event_type === "PAYMENT.CAPTURE.COMPLETED") {
      if (order.status === "SUCCESS") {
        return new Response("Already processed", { status: 200 });
      }

      if (order?.isFromCart) {
        await Cart.findOneAndDelete({
          userId: order.userId,
        });
      }

      order.status = "SUCCESS";
      order.transactionId = event.resource.id;
      await order.save();

      const user = await User.findById(order.userId)

      if (user) {
        await sendPurchaseSuccessInfo(user.email, user.name, order)
      }

    }

    if (event.event_type === "PAYMENT.CAPTURE.DENIED") {
      if (order.status === "FAILED") {
        return new Response("Already processed", { status: 200 });
      }

      order.status = "FAILED";
      order.transactionId = event.resource.id;
      await order.save();
    }

    return new Response("OK", { status: 200 });
  } catch (error: any) {

    return new Response("Webhook Error: " + (error?.message ?? "unknown"), {
      status: 500,
    });
  }
}
