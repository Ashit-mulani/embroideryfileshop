import { db } from "@/lib/db/db";
import { verifyAdmin } from "@/middleware/admin-auth";
import Order from "@/models/order-model";
import { funcHandler } from "@/utils/funcHandler";
import { errorRes, successRes } from "@/utils/response";

export const GET = funcHandler(async (): Promise<Response> => {
    const { admin, isAdmin } = await verifyAdmin();

    if (!isAdmin || !admin) {
        return errorRes("You are not an Admin", 403);
    }

    await db();

    const orders = await Order.find().sort({ createdAt: -1 })
    if (!orders) {
        return errorRes("orders not found", 404)
    }

    return successRes(orders, "orders fetched successfully", 200)
})