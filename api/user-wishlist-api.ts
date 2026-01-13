import { api } from "@/lib/axios";
import { ResponseData } from "@/types/route-type";
import type { AxiosError } from "axios";

export const addToWishlist = async (id: string): Promise<ResponseData> => {
  try {
    const res = await api.post(`/api/wishlist/${id}`);
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "failed to add in wishlist");
  }
};

export const removeFromWishlist = async (id: string): Promise<ResponseData> => {
  try {
    const res = await api.put(`/api/wishlist/${id}`);
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "failed to remove from wishlist");
  }
};

export const getWishlist = async (): Promise<ResponseData> => {
  try {
    const res = await api.get(`/api/wishlist`);
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "failed to get wishlist");
  }
};
