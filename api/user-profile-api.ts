import { api } from "@/lib/axios";
import { ResponseData } from "@/types/route-type";
import type { AxiosError } from "axios";

export const updateProfile = async (data: {
  name: string;
  profilePhoto: File | "1";
}): Promise<ResponseData> => {
  try {
    const formData = new FormData();
    if (data.name) {
      formData.append("name", data.name);
    }
    if (data.profilePhoto) {
      formData.append("profilePhoto", data.profilePhoto);
    }
    const res = await api.post(`/api/profile`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes?.message || "failed to update profile");
  }
};
