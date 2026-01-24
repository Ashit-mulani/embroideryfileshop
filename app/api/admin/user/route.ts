import { db } from "@/lib/db/db";
import { verifyAdmin } from "@/middleware/admin-auth";
import User from "@/models/user-model";
import { funcHandler } from "@/utils/funcHandler";
import { errorRes, successRes } from "@/utils/response";

export const GET = funcHandler(async (): Promise<Response> => {
    const { admin, isAdmin } = await verifyAdmin();

    if (!isAdmin || !admin) {
        return errorRes("You are not an Admin", 403);
    }

    await db();

    const users = await User.find()

    if (!users) {
        return errorRes("users not found", 404)
    }

    return successRes(users, "user fetched successfully", 200)
})