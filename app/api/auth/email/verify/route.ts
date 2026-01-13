import { db } from "@/lib/db/db";
import User from "@/models/user-model";
import { errorRes, successRes } from "@/utils/response";
import { funcHandler } from "@/utils/funcHandler";
import { parseBody } from "@/utils/body";
import { validateFields } from "@/utils/validateFields";
import { generateAccessToken, generateRefreshToken } from "@/utils/token";
import RefreshToken from "@/models/refreshtoken-model";
import { setAccessToken, setRefreshToken } from "@/utils/cookies";
import Cart from "@/models/cart-model";
import WishList from "@/models/wishlist-model";

const PRODUCT_POPULATE_FIELDS = "_id slug title price discount images isActive";

export const POST = funcHandler(async function (
  req: Request,
): Promise<Response> {
  const { email, otpCode } = await parseBody(req);

  validateFields({ email, otpCode });

  await db();

  const user = await User.findOne({ email }).select(
    "-devices -providers -__v -createdAt -updatedAt",
  );

  if (!user) {
    return errorRes("User not found with this email!", 404);
  }

  if (!user.otp || !user.otp.code || !user.otp.expiry) {
    return errorRes("OTP has expired.", 400);
  }

  if (user.otp.expiry < new Date()) {
    return errorRes("OTP has expired.", 400);
  }

  if (user.otp.code !== otpCode) {
    return errorRes("Invalid OTP.", 400);
  }

  const rt = await generateRefreshToken({
    _id: user._id,
    email: user.email,
  });

  const refreshTokenData = {
    userId: user._id,
    token: rt,
    userSnapshot: {
      name: user.name,
      email: user.email,
      profilePhoto: user.profilePhoto,
    },
  };

  const refreshToken = await RefreshToken.create(refreshTokenData);

  if (!refreshToken) {
    return errorRes(
      "There was an issue completing your login. Please try again",
      500,
    );
  }

  const at = await generateAccessToken({
    _id: user._id,
    email,
    name: user.name,
    profilePhoto: user?.profilePhoto || "",
  });

  await setAccessToken(at);

  await setRefreshToken(rt);

  user.otp = undefined;

  await user.save();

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

  return successRes({ user, cart, wishList }, "Login successful!", 200);
});
