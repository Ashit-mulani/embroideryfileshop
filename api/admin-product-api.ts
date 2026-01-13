import { api } from "@/lib/axios";
import { ProductFormData } from "@/types/form";
import { ResponseData } from "@/types/route-type";
import { isAnyImageOversized } from "@/utils/checkImageSize";
import { AxiosError } from "axios";
import { toast } from "sonner";

// Create product
export const adminCreateProduct = async (
  data: ProductFormData,
): Promise<ResponseData> => {
  try {
    const formData = new FormData();

    // Required fields
    formData.append("title", data.title ?? "");
    formData.append("description", data.description ?? "");
    formData.append(
      "price",
      data.price !== undefined ? String(data.price) : "",
    );
    formData.append(
      "discount",
      data.discount !== undefined ? String(data.discount) : "0",
    );
    formData.append("categoryId", data.categoryId ?? "");

    // Product details is HTML string
    if (data.productDetails !== undefined)
      formData.append("productDetails", data.productDetails);

    // isActive as string "true"/"false"
    if (data.isActive !== undefined)
      formData.append("isActive", String(data.isActive));

    // Keywords from comma-separated string, add one entry per keyword
    if (typeof data.keywords === "string" && data.keywords !== "") {
      data.keywords
        .split(",")
        .map((kw: string) => kw.trim())
        .filter((kw: string) => kw.length > 0)
        .forEach((kw: string) => formData.append("keywords", kw));
    }

    // Product main file
    if (data.file !== undefined && data.file !== null) {
      formData.append("file", data.file);
    }

    // Images (File[])
    if (Array.isArray(data.images)) {
      data.images.forEach((img) => {
        if (img) formData.append("images", img);
      });
    }

    const res = await api.post(`/api/admin/product`, formData);
    return res.data;
  } catch (error: AxiosError | any) {
    console.log(error);
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes?.message || "Failed to create product");
  }
};

// Update product
export const adminUpdateProduct = async (
  id: string,
  data: ProductFormData,
): Promise<ResponseData> => {
  try {
    const formData = new FormData();
    if (data.title !== undefined) formData.append("title", data.title);
    if (data.description !== undefined)
      formData.append("description", data.description);
    if (data.price !== undefined) formData.append("price", String(data.price));
    if (data.discount !== undefined)
      formData.append("discount", String(data.discount));
    if (data.categoryId !== undefined)
      formData.append("categoryId", data.categoryId);
    if (data.productDetails !== undefined)
      formData.append("productDetails", data.productDetails);
    if (data.isActive !== undefined)
      formData.append("isActive", String(data.isActive));
    if (data.keywords !== undefined && typeof data.keywords === "string") {
      data.keywords
        .split(",")
        .map((kw: string) => kw.trim())
        .filter((keyword: string) => Boolean(keyword))
        .forEach((keyword: string) => formData.append("keywords", keyword));
    }
    if (data.file !== undefined && data.file !== null) {
      formData.append("file", data.file);
    }

    const res = await api.put(`/api/admin/product/${id}`, formData);

    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes?.message || "Failed to update product");
  }
};

// Delete product
export const adminDeleteProduct = async (id: string): Promise<ResponseData> => {
  try {
    const res = await api.delete(`/api/admin/product/${id}`);
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes?.message || "Failed to delete product");
  }
};

// Add/replace multiple product images at given indexes
export const adminUpdateProductImages = async (
  id: string,
  images: File[],
  indexes?: number[],
): Promise<ResponseData> => {
  try {
    const formData = new FormData();

    if (Array.isArray(images)) {
      if (isAnyImageOversized(images as File[])) {
        toast.error(
          "Each image must be 2MB or smaller. Please select smaller files.",
        );
        throw new Error(
          "Each image must be 2MB or smaller. Please select smaller files.",
        );
      }
      images.forEach((file) => {
        formData.append("images", file);
      });
    }

    if (indexes && indexes.length > 0) {
      indexes.forEach((index) => {
        formData.append("indexes", String(index));
      });
    }

    const res = await api.patch(`/api/admin/product/image/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes?.message || "Failed to update product images");
  }
};

// Delete product images by indexes
export const adminDeleteProductImages = async (
  id: string,
  indexes: number[],
): Promise<ResponseData> => {
  try {
    const formData = new FormData();
    if (Array.isArray(indexes)) {
      indexes.forEach((index) => {
        formData.append("indexes", String(index));
      });
    }
    const res = await api.put(`/api/admin/product/image/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes?.message || "Failed to delete product images");
  }
};

// getFile
export const adminGetProductFile = async (
  id: string,
): Promise<ResponseData> => {
  try {
    const res = await api.get(`/api/admin/product/file/${id}`);
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes?.message || "Failed to fetch product file URL");
  }
};

// search product
export const adminSearchProduct = async ({
  search,
}: {
  search: string;
}): Promise<ResponseData> => {
  try {
    const res = await api.post(`/api/admin/product/search/${search}`, {
      search,
    });
    return res.data;
  } catch (error: AxiosError | any) {
    const errorRes = error?.response?.data as ResponseData;
    throw new Error(errorRes?.message || "Failed to fetch product file URL");
  }
};
