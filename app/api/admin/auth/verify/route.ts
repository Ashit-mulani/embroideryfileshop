import { db } from "@/lib/db/db";
import User from "@/models/user-model";
import { errorRes, successRes } from "@/utils/response";
import { funcHandler } from "@/utils/funcHandler";
import { parseBody } from "@/utils/body";
import { validateFields } from "@/utils/validateFields";
import { generateAccessToken, generateRefreshToken } from "@/utils/token";
import RefreshToken from "@/models/refreshtoken-model";
import { setAccessToken, setRefreshToken } from "@/utils/cookies";

export const POST = funcHandler(async function (
  req: Request
): Promise<Response> {
  const { email, otpCode } = await parseBody(req);

  validateFields({ email, otpCode });

  await db();

  const admin = await User.findOne({ email });

  console.log(admin);

  if (!admin) {
    return errorRes("admin not found with this email!", 404);
  }

  if (!admin.otp || !admin.otp.code || !admin.otp.expiry) {
    return errorRes("OTP has expired.", 400);
  }

  if (admin.otp.expiry < new Date()) {
    return errorRes("OTP has expired.", 400);
  }

  if (admin.otp.code !== otpCode) {
    return errorRes("Invalid OTP.", 400);
  }

  const rt = await generateRefreshToken({
    _id: admin._id,
    email: admin.email,
    isAdmin: true,
  });

  const refreshTokenData = {
    userId: admin._id,
    token: rt,
    userSnapshot: {
      name: admin.name,
      email: admin.email,
      profilePhoto: admin.profilePhoto,
    },
  };

  const refreshToken = await RefreshToken.create(refreshTokenData);

  if (!refreshToken) {
    return errorRes(
      "There was an issue completing your login. Please try again",
      500
    );
  }

  const at = await generateAccessToken({
    _id: admin._id,
    email,
    name: admin.name,
    profilePhoto: admin?.profilePhoto || "",
    isAdmin: true,
  });

  await setAccessToken(at);

  await setRefreshToken(rt);

  admin.otp = undefined;

  await admin.save();

  return successRes(admin, "Login successful!", 200);
});
