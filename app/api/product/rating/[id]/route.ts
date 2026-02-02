import { db } from "@/lib/db/db";
import Product from "@/models/product-model";
import Review from "@/models/review-model";
import { parseBody } from "@/utils/body";
import { getAccessToken } from "@/utils/cookies";
import { funcHandler } from "@/utils/funcHandler";
import { getIdFromRequest } from "@/utils/request";
import { errorRes, successRes } from "@/utils/response";
import { verifyAccessToken } from "@/utils/token";

export const POST = funcHandler(async (req: Request): Promise<Response> => {
    const id = getIdFromRequest(req);
    if (!id) return errorRes("Product id is required", 400);

    const token = await getAccessToken();
    if (!token) return errorRes("Unauthorized", 401);

    let decoded: any;
    try {
        decoded = verifyAccessToken(token);
    } catch {
        return errorRes("Unauthorized", 401);
    }

    const userId = decoded._id || decoded.id;

    const { rating, review } = await parseBody(req);

    if (typeof rating !== "number" || rating < 1 || rating > 5) {
        return errorRes("Rating must be between 1 and 5", 400);
    }

    if (review && review.length > 500) {
        return errorRes("Review must be under 500 characters", 400);
    }

    const existingReview = await Review.findOne({
        productId: id,
        userId,
    });

    if (existingReview) {
        return errorRes("You have already reviewed this product", 400);
    }

    const product = await Product.findById(id);
    if (!product) return errorRes("Product not found", 404);

    await Review.create({
        productId: product._id,
        userId,
        rating,
        text: review,
    });

    const prevCount = product.totalRating || 0;
    const prevAvg = product.averageRating || 0;

    const newCount = prevCount + 1;
    const newAvg =
        (prevAvg * prevCount + rating) / newCount;

    product.totalRating = newCount;
    product.averageRating = Number(newAvg.toFixed(2));

    await product.save();

    return successRes(
        {
            averageRating: product.averageRating,
            totalRating: product.totalRating,
        },
        "Rating added successfully",
        201
    );
});
