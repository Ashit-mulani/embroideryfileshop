import { api } from "@/lib/axios";
import { ResponseData } from "@/types/route-type";
import type { AxiosError } from "axios";

const currency = "USD";

export const createOrder = async (
  productIds: string[],
  isFromCart?: boolean,
): Promise<ResponseData> => {
  try {
    const reqBody: any = {
      productIds,
      currency,
    };
    if (typeof isFromCart === "boolean") {
      reqBody.isFromCart = isFromCart;
    }
    const res = await api.post(`/api/order`, reqBody);
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes?.message || "failed to create order");
  }
};

export const getOrderById = async (id: string): Promise<ResponseData> => {
  try {
    const res = await api.get(`/api/order/${id}`);
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "failed to get Order");
  }
};

export const getOrders = async (year?: string): Promise<ResponseData> => {
  try {
    let res;
    if (year) {
      res = await api.get(`/api/order?year=${year}`);
    } else {
      res = await api.get(`/api/order`);
    }
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "failed to get Orders");
  }
};

export const updateOrderStatus = async (
  id?: string,
  status?: "CREATED" | "PENDING" | "SUCCESS" | "FAILED" | string,
): Promise<ResponseData> => {
  try {
    const res = await api.put(`/api/order/${id}`, { status });
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "failed to updated order");
  }
};

export const getFile = async (
  orderId: string,
  productId: string,
): Promise<ResponseData> => {
  try {
    const res = await api.get(
      `/api/order/file/${orderId}?productId=${productId}`,
    );
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "failed to get product file");
  }
};
