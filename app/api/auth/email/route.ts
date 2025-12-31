import { db } from "@/lib/db/db";
import User from "@/models/user-model";
import { getOTP } from "@/utils/otp";
import { errorRes, successRes } from "@/utils/response";
import { funcHandler } from "@/utils/funcHandler";
import { sendOtp } from "@/lib/services/sendEmail";
import { parseBody } from "@/utils/body";
import { validateFields } from "@/utils/validateFields";
import { isDeviceMatch } from "@/utils/device";

export const runtime = "nodejs";

export const POST = funcHandler(async function (
  req: Request
): Promise<Response> {
  const { email, device } = await parseBody(req);

  validateFields({ email });

  await db();

  let user = await User.findOne({ email });

  const otpCode = getOTP();

  const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

  if (!user) {
    const name = email.split("@")[0];
    const profilePhoto = null;

    user = await User.create({
      email,
      name,
      profilePhoto,
      devices: device ? [device] : [],
      otp: {
        code: otpCode,
        expiry: otpExpiry,
      },
    });

    if (!user) {
      return errorRes("Failed to create account, Please try again later.", 500);
    }
  } else {
    user.otp = {
      code: otpCode,
      expiry: otpExpiry,
    };

    if (device) {
      const hasThisDevice = user.devices.some((d: any) =>
        isDeviceMatch(d, device)
      );
      if (!hasThisDevice) {
        user.devices.push(device);
        // send alert email
      }
    }

    await user.save();
  }

  const sent = await sendOtp(user.email, user.name, otpCode);

  if (!sent) {
    return errorRes(
      "Unable to send verification code. Please try again later.",
      500
    );
  }

  return successRes(
    { email: user?.email },
    "Verify your email with the OTP.",
    200
  );
});
