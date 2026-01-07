import { api } from "@/lib/axios";
import { ResponseData } from "@/types/route-type";
import type { AxiosError } from "axios";

export const layoutCategories = async (): Promise<ResponseData> => {
  try {
    const res = await api.get("/api/layout/categories");
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "failed to fetch catgories");
  }
};
