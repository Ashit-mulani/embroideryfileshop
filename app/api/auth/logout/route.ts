import { db } from "@/lib/db/db";
import { errorRes, successRes } from "@/utils/response";
import { funcHandler } from "@/utils/funcHandler";
import { verifyRefreshToken } from "@/utils/token";
import RefreshToken from "@/models/refreshtoken-model";
import { clearAuthCookies, getRefreshToken } from "@/utils/cookies";
import { TokenData } from "@/types/route-type";

export const POST = funcHandler(async function (
  req: Request
): Promise<Response> {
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

  await RefreshToken.findOneAndDelete({
    token,
    userId: tokenData?._id,
  });

  await clearAuthCookies();

  return successRes({}, "Logout success", 200);
});
