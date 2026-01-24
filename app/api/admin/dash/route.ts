import { db } from "@/lib/db/db";
import { verifyAdmin } from "@/middleware/admin-auth";
import Category from "@/models/category-model";
import Order from "@/models/order-model";
import Product from "@/models/product-model";
import User from "@/models/user-model";
import { funcHandler } from "@/utils/funcHandler";
import { errorRes, successRes } from "@/utils/response";

export const GET = funcHandler(async (): Promise<Response> => {
    const { admin, isAdmin } = await verifyAdmin();

    if (!isAdmin || !admin) {
        return errorRes("You are not an Admin", 403);
    }

    await db();

    const [totalProduct, totalCategory, totalUser, totalOrder, latestOrders] =
        await Promise.all([
            Product.countDocuments(),
            Category.countDocuments(),
            User.countDocuments(),
            Order.countDocuments(),
            Order.find({})
                .sort({ createdAt: -1 })
                .limit(10)
                .lean(),
        ]);

    return successRes({
        totalProduct,
        totalCategory,
        totalUser,
        totalOrder,
        latestOrders,
    });
});