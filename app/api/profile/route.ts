import User from "@/models/user-model";
import { db } from "@/lib/db/db";
import { errorRes, successRes } from "@/utils/response";
import { funcHandler } from "@/utils/funcHandler";
import { verifyAccessToken } from "@/utils/token";
import { getAccessToken } from "@/utils/cookies";
import { parseFormBody } from "@/utils/body";
import { put } from "@/lib/aws/put";
import { del } from "@/lib/aws/del";
import { getString } from "@/types/form";
import { getS3KeyFromUrl } from "@/utils/getS3KeyFromUrl";

export const POST = funcHandler(async (req: Request): Promise<Response> => {
  const token = await getAccessToken();

  if (!token) {
    return errorRes("Unauthorized: No access token", 401);
  }

  let decoded: any;
  try {
    decoded = verifyAccessToken(token);
  } catch {
    return errorRes("Unauthorized: Invalid access token", 401);
  }

  if (!decoded) {
    return errorRes("Unauthorized: No Data of User", 401);
  }

  const userId = decoded._id || decoded.id;

  const formData = await parseFormBody(req);

  const name = getString(formData, "name");

  let profilePhoto: File | undefined = undefined;
  let isRemoveProfilePhoto = false;

  const profilePhotoField = formData.get("profilePhoto");

  if (profilePhotoField === "1") {
    isRemoveProfilePhoto = true;
  } else if (profilePhotoField instanceof File && profilePhotoField.size > 0) {
    profilePhoto = profilePhotoField;
  }

  let profilePhotoUrl: string | undefined = undefined;

  if (profilePhoto) {
    profilePhotoUrl = await put({ file: profilePhoto }, "profile");
  }


  if (!name && !profilePhotoUrl && !isRemoveProfilePhoto) {
    return errorRes("No profile data provided to update", 400);
  }

  await db();

  const user = await User.findById(userId);

  if (!user) {
    return errorRes("User not found", 404);
  }

  const updateFields: Record<string, any> = {};

  if (name) updateFields.name = name;

  if (isRemoveProfilePhoto) {
    updateFields.profilePhoto = null;
  } else if (profilePhotoUrl) {
    updateFields.profilePhoto = profilePhotoUrl;
  }

  if ((profilePhoto || isRemoveProfilePhoto) && user.profilePhoto) {
    const oldKey = getS3KeyFromUrl(user.profilePhoto);
    if (oldKey) {
      await del(oldKey).catch(() =>
        console.warn("Failed to delete old profile photo:", oldKey),
      );
    }
  }

  await user.save()

  return successRes(user, "profile updated successfully", 200);
});
