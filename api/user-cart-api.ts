import { api } from "@/lib/axios";
import { ResponseData } from "@/types/route-type";
import type { AxiosError } from "axios";

export const addToCart = async (id: string): Promise<ResponseData> => {
  try {
    const res = await api.post(`/api/cart/${id}`);
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "failed to add in cart");
  }
};

export const removeFromCart = async (id: string): Promise<ResponseData> => {
  try {
    const res = await api.put(`/api/cart/${id}`);
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "failed to remove from cart");
  }
};

export const getCart = async (): Promise<ResponseData> => {
  try {
    const res = await api.put(`/api/cart`);
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "failed to get cart");
  }
};
