import { api } from "@/lib/axios";
import { ResponseData } from "@/types/route-type";
import type { AxiosError } from "axios";

export const adminAuth = async (data: {
  email: string;
}): Promise<ResponseData> => {
  try {
    const res = await api.post("/api/admin/auth", data);
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "Email login failed");
  }
};

export const adminAuthVerify = async (data: {
  email: string;
  otpCode: string;
}): Promise<ResponseData> => {
  try {
    const res = await api.post("/api/admin/auth/verify", data);
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "otp verification failed");
  }
};

export const admin = async (): Promise<ResponseData> => {
  try {
    const res = await api.post("/api/admin/auth/refresh");
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "");
  }
};

export const changeAdminEMail = async (data: {
  email: string;
  otpCode: string;
  newEmail: string;
}): Promise<ResponseData> => {
  try {
    const res = await api.post("/api/admin/auth/email/change", data);
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "");
  }
};
