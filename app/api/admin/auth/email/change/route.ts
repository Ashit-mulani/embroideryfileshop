import { db } from "@/lib/db/db";
import User from "@/models/user-model";
import { errorRes, successRes } from "@/utils/response";
import { funcHandler } from "@/utils/funcHandler";
import { parseBody } from "@/utils/body";
import { validateFields } from "@/utils/validateFields";

export const POST = funcHandler(async function (
  req: Request
): Promise<Response> {
  const { email, otpCode, newEmail } = await parseBody(req);

  validateFields({ email, otpCode, newEmail });

  await db();

  const admin = await User.findOne({ email, isAdmin: true });

  if (!admin) {
    return errorRes("admin account not found!", 403);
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

  const emailExist = await User.findOne({ email: newEmail });

  if (emailExist) {
    return errorRes("user with this email already exist", 400);
  }

  const name = newEmail.split("@")[0];

  admin.email = newEmail;

  admin.name = name;

  admin.otp = undefined;

  await admin.save();

  return successRes(admin, "Verify your email with the OTP.", 200);
});
