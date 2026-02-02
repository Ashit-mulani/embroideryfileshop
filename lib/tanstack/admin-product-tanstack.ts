import {
  adminCreateProduct,
  adminUpdateProduct,
  adminDeleteProduct,
  adminUpdateProductImages,
  adminDeleteProductImages,
  adminGetProductFile,
  adminSearchProduct,
} from "@/api/admin-product-api";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ProductFormData } from "@/types/form";
import {
  addAdminProduct,
  deleteAdminProduct,
  updateAdminProduct,
  updateAdminProductImages,
} from "@/lib/store/slice/admin/product-slice";
import { useAppDispatch } from "../providers/redux-provider";

export const useCreateProduct = () => {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async ({ data }: { data: ProductFormData }) => {
      const res = await adminCreateProduct(data);
      if (res.success) {
        dispatch(addAdminProduct(res.data));
      }
      return res.success;
    },
  });
};

export const useUpdateProduct = () => {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string | any;
      data: ProductFormData;
    }) => {
      const res = await adminUpdateProduct(id, data);
      if (res.success) {
        dispatch(updateAdminProduct({ id, data: res.data }));
      }
      return res.success;
    },
  });
};

export const useDeleteProduct = () => {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async ({ id }: { id: string }) => {
      const res = await adminDeleteProduct(id);
      if (res.success) {
        dispatch(deleteAdminProduct({ id }));
      }
      return res.success;
    },
  });
};

export const useUpdateProductImages = () => {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async ({
      id,
      images,
      indexes,
    }: {
      id: string;
      images: File[];
      indexes?: number[];
    }) => {
      const res = await adminUpdateProductImages(id, images, indexes);
      if (res.success) {
        dispatch(updateAdminProductImages({ id, images: res.data.images, updatedAt: res.data.updatedAt }));
      }
      return res.success;
    },
  });
};

export const useDeleteProductImage = () => {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async ({ id, indexes }: { id: string; indexes: number[] }) => {
      const res = await adminDeleteProductImages(id, indexes);
      if (res.success) {
        dispatch(updateAdminProductImages({ id, images: res.data.images, updatedAt: res.data.updatedAt }));
      }
      return res.success;
    },
  });
};

export const useAdminGetProductFile = (id: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ["admin-product-file", id],
    queryFn: () => adminGetProductFile(id),
  });
};

export const useAdminSearchProduct = () => {
  return useMutation({
    mutationFn: async ({ search }: { search: string }) => {
      const res = await adminSearchProduct({ search });
      if (res.success) {
        return res.data;
      }
    },
  });
};
