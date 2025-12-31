import { db } from "@/lib/db/db";
import { errorRes, refreshRes, successRes } from "@/utils/response";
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

export const POST = funcHandler(async function (req: Request): Promise<any> {
  const token = await getRefreshToken();

  if (!token) {
    return errorRes("No refresh token provided", 403);
  }

  let tokenData: TokenData | null = null;

  try {
    const verified = await verifyRefreshToken(token);

    if (typeof verified === "object" && verified !== null) {
      tokenData = {
        _id: (verified as any)._id,
        email: (verified as any).email,
        isAdmin: (verified as any).isAdmin,
      };
    } else {
      return errorRes("Invalid refresh token data", 403);
    }
  } catch (error) {
    return errorRes("Invalid or expired refresh token", 403);
  }

  if (!tokenData?._id) {
    return errorRes("Invalid token payload", 403);
  }

  if (!tokenData.isAdmin) {
    return errorRes("You are not an Admin", 403);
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

  const user = {
    ...refreshTokenDoc?.userSnapshot,
    _id: refreshTokenDoc?.userId,
    isAdmin: true,
  };

  const at = await generateAccessToken(user);

  let rt = refreshTokenDoc.token;

  const now = Date.now();
  const createdAt = new Date(refreshTokenDoc.createdAt).getTime();
  const age = now - createdAt;

  const fortyFiveDays = 45 * 24 * 60 * 60 * 1000;

  if (age >= fortyFiveDays) {
    rt = await generateRefreshToken({
      userId: user._id,
      email: user.email,
      isAdmin: true,
    });

    const refreshTokenData = {
      userId: user._id,
      token: rt,
      userSnapshot: user,
    };

    RefreshToken.deleteOne({ token: refreshTokenDoc.token }).exec();

    const newRt = await RefreshToken.create(refreshTokenData);

    if (!newRt) {
      return errorRes(
        "Failed to issue new refresh token. Re-login required",
        500
      );
    }
  }

  await setAccessToken(at);

  if (rt) {
    await setRefreshToken(rt);
  }

  return successRes({ ...user, at }, "Token refreshed", 200);
});
