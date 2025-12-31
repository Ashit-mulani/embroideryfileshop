import { TokenData } from "@/types/route-type";
import { getAccessToken } from "@/utils/cookies";
import { verifyAccessToken } from "@/utils/token";

export const verifyAdmin = async (): Promise<{
  admin: any;
  isAdmin: boolean;
}> => {
  const token = await getAccessToken();

  if (!token) {
    return {
      admin: null,
      isAdmin: false,
    };
  }

  try {
    const tokenData: TokenData | any = await verifyAccessToken(token);
    if (tokenData && tokenData.isAdmin) {
      return {
        admin: tokenData,
        isAdmin: true,
      };
    }
    return {
      admin: tokenData,
      isAdmin: false,
    };
  } catch (error) {
    return {
      admin: null,
      isAdmin: false,
    };
  }
};
