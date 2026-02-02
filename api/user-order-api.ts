import { api } from "@/lib/axios";
import { RecheckOrderStatusResponseData, ResponseData } from "@/types/route-type";
import { ALLOWED_CURRENCIES } from "@/utils/currency";
import { getCurrencyByIp } from "@/utils/device";
import type { AxiosError } from "axios";

async function getCurrencyTimeout(
  timeoutMs = 5000,
): Promise<any | undefined> {
  try {
    return await Promise.race([
      getCurrencyByIp(),
      new Promise<undefined>((resolve) =>
        setTimeout(() => resolve(undefined), timeoutMs),
      ),
    ]);
  } catch {
    return undefined;
  }
}

export const createOrder = async (
  productIds: string[],
  isFromCart?: boolean,
): Promise<ResponseData> => {
  const ipCurrency = await getCurrencyTimeout()

  let currency = "USD";

  if (ipCurrency && typeof ipCurrency === "string") {
    const upperCurrency: any = ipCurrency.toUpperCase();
    if (ALLOWED_CURRENCIES.includes(upperCurrency)) {
      currency = upperCurrency;
    }
  }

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

export const addReview = async (productId: string, data: { rating: number, review: string }): Promise<ResponseData> => {
  try {
    const res = await api.post(
      `/api/product/rating/${productId}`,
      data
    );
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "failed to post review");
  }
}

export const paymentStatusRecheck = async (orderId: string): Promise<ResponseData<RecheckOrderStatusResponseData>> => {
  try {
    const res = await api.get(
      `/api/order/recheck/${orderId}`,
    );
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "failed to recheck payment status, try later");
  }
}