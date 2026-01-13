import { db } from "@/lib/db/db";
import { errorRes, successRes } from "@/utils/response";
import { funcHandler } from "@/utils/funcHandler";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "@/utils/token";
import RefreshToken from "@/models/refreshtoken-model";
import {
  getRefreshToken,
  setAccessToken,
  setRefreshToken,
} from "@/utils/cookies";
import { TokenData } from "@/types/route-type";
import Cart from "@/models/cart-model";
import WishList from "@/models/wishlist-model";
import User from "@/models/user-model";

const PRODUCT_POPULATE_FIELDS = "_id slug title price discount images isActive";

export const POST = funcHandler(async function (req: Request): Promise<any> {
  const token = await getRefreshToken();

  if (!token) {
    return errorRes("No refresh token provided", 401);
  }

  let tokenData: TokenData | null = null;

  try {
    const verified = await verifyRefreshToken(token);

    if (typeof verified === "object" && verified !== null) {
      tokenData = {
        _id: (verified as any)._id,
        email: (verified as any).email,
      };
    } else {
      return errorRes("Invalid refresh token data", 400);
    }
  } catch (error) {
    return errorRes("Invalid or expired refresh token", 400);
  }

  if (!tokenData?._id) {
    return errorRes("Invalid token payload", 400);
  }

  await db();

  const refreshTokenDoc = await RefreshToken.findOne({
    token,
    userId: tokenData._id,
  });

  if (!refreshTokenDoc) {
    return errorRes("Refresh token not found", 404);
  }

  if (!refreshTokenDoc.userSnapshot) {
    return errorRes("Refresh token data invalid", 404);
  }

  const user = await User.findById(refreshTokenDoc?.userId);

  const at = await generateAccessToken({
    _id: user._id,
    email: user.email,
    name: user.name,
    profilePhoto: user.profilePhoto,
  });

  let rt = refreshTokenDoc.token;

  const now = Date.now();
  const createdAt = new Date(refreshTokenDoc.createdAt).getTime();
  const age = now - createdAt;

  const fortyFiveDays = 45 * 24 * 60 * 60 * 1000;

  if (age >= fortyFiveDays) {
    rt = await generateRefreshToken({
      _id: user._id,
      email: user.email,
    });

    const refreshTokenData = {
      userId: user._id,
      token: rt,
      userSnapshot: {
        email: user.email,
        name: user.name,
        profilePhoto: user.profilePhoto,
      },
    };

    RefreshToken.deleteOne({ token: refreshTokenDoc.token }).exec();

    const newRt = await RefreshToken.create(refreshTokenData);

    if (!newRt) {
      return errorRes(
        "Failed to issue new refresh token. Re-login required",
        500,
      );
    }
  }

  await setAccessToken(at);

  if (rt) {
    await setRefreshToken(rt);
  }

  const [cart, wishList] = await Promise.all([
    Cart.findOne({ userId: user._id }).populate({
      path: "productIds",
      select: PRODUCT_POPULATE_FIELDS,
    }),
    WishList.findOne({ userId: user._id }).populate({
      path: "productIds",
      select: PRODUCT_POPULATE_FIELDS,
    }),
  ]);

  return successRes({ user, cart, wishList, at }, "Token refreshed", 200);
});
