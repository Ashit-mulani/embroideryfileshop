import { db } from "@/lib/db/db";
import User from "@/models/user-model";
import { getOTP } from "@/utils/otp";
import { errorRes, successRes } from "@/utils/response";
import { funcHandler } from "@/utils/funcHandler";
import { sendOtp } from "@/lib/services/sendEmail";
import { parseBody } from "@/utils/body";
import { validateFields } from "@/utils/validateFields";

export const POST = funcHandler(async function (
  req: Request
): Promise<Response> {
  const { email } = await parseBody(req);

  validateFields({ email });

  await db();

  const admin = await User.findOne({ email, isAdmin: true });

  if (!admin) {
    return errorRes("admin account not found!", 404);
  }

  const otpCode = getOTP();

  const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

  admin.otp = {
    code: otpCode,
    expiry: otpExpiry,
  };

  await admin.save();

  const sent = await sendOtp(admin.email, admin.name, otpCode);

  if (!sent) {
    return errorRes(
      "Unable to send verification code. Please try again later.",
      500
    );
  }

  return successRes(
    { email: admin?.email },
    "Verify your email with the OTP.",
    200
  );
});
