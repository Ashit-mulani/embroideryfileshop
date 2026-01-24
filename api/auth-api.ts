import { api } from "@/lib/axios";
import { ResponseData } from "@/types/route-type";
import { getDeviceInfo } from "@/utils/device";
import type { AxiosError } from "axios";
import axios from "axios";

async function getDeviceInfoWithTimeout(
  timeoutMs = 5000,
): Promise<any | undefined> {
  try {
    return await Promise.race([
      getDeviceInfo(),
      new Promise<undefined>((resolve) =>
        setTimeout(() => resolve(undefined), timeoutMs),
      ),
    ]);
  } catch {
    return undefined;
  }
}




export const email = async (data: { email: string }): Promise<ResponseData> => {
  // const device = await getDeviceInfoWithTimeout();
  try {
    const res = await api.post("/api/auth/email", {
      ...data,
      // device: device || undefined,
    });
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "Email login failed");
  }
};

export const google = async (data: { code: string }): Promise<ResponseData> => {
  // const device = await getDeviceInfoWithTimeout();
  try {
    const res = await api.post("/api/auth/google", {
      ...data,
      // device: device || undefined,
    });
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "google login failed");
  }
};

export const verify = async (data: {
  email: string;
  otpCode: string;
}): Promise<ResponseData> => {
  try {
    const res = await api.post("/api/auth/email/verify", data);
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "otp verification failed");
  }
};

export const me = async (): Promise<ResponseData> => {
  try {
    const res = await api.post("/api/auth/refresh");
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "");
  }
};

export const logout = async (): Promise<ResponseData> => {
  try {
    const res = await api.post("/api/auth/logout");
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "");
  }
};

export const meSafe = async (): Promise<ResponseData> => {
  try {
    const res = await axios.post(
      "/api/auth/refresh",
      {},
      { withCredentials: true },
    );
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "");
  }
};
