import { db } from "@/lib/db/db";
import User from "@/models/user-model";
import { errorRes, successRes } from "@/utils/response";
import { funcHandler } from "@/utils/funcHandler";
import { parseBody } from "@/utils/body";
import { validateFields } from "@/utils/validateFields";
import oauth2Client from "@/configs/google-oauth-client";
import { generateAccessToken, generateRefreshToken } from "@/utils/token";
import RefreshToken from "@/models/refreshtoken-model";
import { setAccessToken, setRefreshToken } from "@/utils/cookies";
import { isDeviceMatch } from "@/utils/device";
import Cart from "@/models/cart-model";
import WishList from "@/models/wishlist-model";

const PRODUCT_POPULATE_FIELDS = "_id slug title price discount images isActive";

function getMissingFields(
  user: any,
  providerName: string | undefined,
  providerProfilePhoto: string | undefined,
) {
  const updates: { name?: string; profilePhoto?: string } = {};

  if (!user.name && typeof providerName === "string")
    updates.name = providerName;
  if (!user.profilePhoto && typeof providerProfilePhoto === "string")
    updates.profilePhoto = providerProfilePhoto;

  return updates;
}

export const POST = funcHandler(async function (
  req: Request,
): Promise<Response> {
  const { code, device } = await parseBody(req);

  validateFields({ googleCode: code });

  try {
    const tokensResponse = await oauth2Client.getToken(code);
    const tokens = tokensResponse.tokens;

    oauth2Client.setCredentials(tokens);

    const ticket = await oauth2Client.verifyIdToken({
      idToken: tokens.id_token as string,
      audience: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID as string,
    });

    const payload = ticket.getPayload();

    if (!payload) {
      return errorRes("Google account token verification failed", 400);
    }

    const {
      email,
      name: providerName,
      picture: providerProfilePhoto,
      sub: googleId,
    } = payload;

    if (!email) {
      return errorRes("Google account has no email.", 400);
    }

    await db();

    let user = await User.findOne({ email });

    const hasGoogleProvider = user
      ? user.providers.some((p: any) => p.type === "google")
      : false;

    if (device && user) {
      const hasThisDevice = user.devices?.some((d: any) =>
        isDeviceMatch(d, device),
      );
      if (!hasThisDevice) {
        await User.updateOne({ _id: user._id }, { $push: { devices: device } });
        // send alert email
      }
    }

    if (!user) {
      user = await User.findOneAndUpdate(
        { email },
        {
          $addToSet: {
            providers: {
              type: "google",
              providerId: typeof googleId === "string" ? googleId : "",
              lastUsed: new Date(),
            },
            ...(device ? { devices: device } : {}),
          },
          $setOnInsert: {
            email,
            ...(typeof providerName === "string" ? { name: providerName } : {}),
            ...(typeof providerProfilePhoto === "string"
              ? { profilePhoto: providerProfilePhoto }
              : {}),
          },
          $set: {
            updatedAt: new Date(),
          },
        },
        { new: true, upsert: true },
      );
    } else if (hasGoogleProvider) {
      const updates = {
        "providers.$.lastUsed": new Date(),
        updatedAt: new Date(),
        ...getMissingFields(user, providerName, providerProfilePhoto),
      };

      user = await User.findOneAndUpdate(
        {
          email,
          "providers.type": "google",
        },
        {
          $set: updates,
        },
        { new: true },
      );
    } else {
      const updates = {
        updatedAt: new Date(),
        ...getMissingFields(user, providerName, providerProfilePhoto),
      };

      user = await User.findOneAndUpdate(
        { email },
        {
          $addToSet: {
            providers: {
              type: "google",
              providerId: typeof googleId === "string" ? googleId : "",
              lastUsed: new Date(),
            },
          },
          $set: updates,
        },
        { new: true },
      );
    }

    if (!user) {
      return errorRes("Failed to login, try again", 500);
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

    const userObj = user.toObject ? user.toObject() : { ...user };
    delete userObj.devices;
    delete userObj.providers;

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

    return successRes(
      { user: userObj, cart, wishList },
      "Login successful!",
      200,
    );
  } catch (error) {
    return errorRes("Failed to login with Google, try again", 500);
  }
});
