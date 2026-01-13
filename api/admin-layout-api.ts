import { api } from "@/lib/axios";
import { LayoutFormData } from "@/types/form";
import { ResponseData } from "@/types/route-type";
import { AxiosError } from "axios";

export const adminUpdateLayout = async (
  data: LayoutFormData,
): Promise<ResponseData> => {
  try {
    const formData = new FormData();
    if (data.banner) {
      formData.append("banner", data.banner);
    }
    if (Array.isArray(data.categoriesIds)) {
      data.categoriesIds.forEach((catId) => {
        if (catId) formData.append("categoriesIds", catId);
      });
    }
    if (Array.isArray(data.productsIds)) {
      data.productsIds.forEach((prodId) => {
        if (prodId) formData.append("productsIds", prodId);
      });
    }
    const res = await api.post(`/api/admin/layout`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes?.message || "Failed to update layout");
  }
};
