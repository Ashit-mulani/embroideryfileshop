import { api } from "@/lib/axios";
import { CategoryFormData } from "@/types/form";
import { ResponseData } from "@/types/route-type";
import { AxiosError } from "axios";

// Create category
export const adminCreateCategory = async (
  data: CategoryFormData,
): Promise<ResponseData> => {
  try {
    const formData = new FormData();
    if (data.name !== undefined) formData.append("name", data.name);
    if (data.parentCategoryId !== undefined && data.parentCategoryId !== null)
      formData.append("parentCategoryId", data.parentCategoryId);
    if (data.isActive !== undefined)
      formData.append("isActive", String(data.isActive));
    if (data.sortOrder !== undefined)
      formData.append("sortOrder", String(data.sortOrder));
    if (data.discount !== undefined)
      formData.append("descount", String(data.discount));
    if (data.seoTitle !== undefined) formData.append("seoTitle", data.seoTitle);
    if (data.seoDescription !== undefined)
      formData.append("seoDescription", data.seoDescription);
    if (data.image !== undefined && data.image !== null)
      formData.append("image", data.image);

    const res = await api.post(`/api/admin/category`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "Failed to create category");
  }
};

// Update category
export const adminUpdateCategory = async (
  id: string,
  data: CategoryFormData,
): Promise<ResponseData> => {
  try {
    const formData = new FormData();
    if (data.name !== undefined) formData.append("name", data.name);
    if (data.parentCategoryId !== undefined && data.parentCategoryId !== null)
      formData.append("parentCategoryId", data.parentCategoryId);
    if (data.isActive !== undefined)
      formData.append("isActive", String(data.isActive));
    if (data.sortOrder !== undefined)
      formData.append("sortOrder", String(data.sortOrder));
    if (data.discount !== undefined)
      formData.append("descount", String(data.discount));
    if (data.seoTitle !== undefined) formData.append("seoTitle", data.seoTitle);
    if (data.seoDescription !== undefined)
      formData.append("seoDescription", data.seoDescription);
    if (data.image !== undefined) {
      if (data.image !== null) {
        formData.append("image", data.image);
      }
    }

    const res = await api.put(`/api/admin/category/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "Failed to update category");
  }
};

// Delete category
export const adminDeleteCategory = async (
  id: string,
): Promise<ResponseData> => {
  try {
    const res = await api.delete(`/api/admin/category/${id}`);
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "Failed to delete category");
  }
};

export const adminGetCategory = async (): Promise<ResponseData> => {
  try {
    const res = await api.get(`/api/admin/category`);
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes.message || "Failed to fetch category");
  }
};
