import { useMutation } from "@tanstack/react-query";
import { CategoryFormData } from "@/types/form";
import { useAppDispatch } from "../providers/redux-provider";
import {
  adminCreateCategory,
  adminDeleteCategory,
  adminUpdateCategory,
} from "@/api/admin-category-api";
import {
  addCategory,
  deleteCategory,
  updateCategory,
} from "../store/slice/admin/category-slice";
import { useRouter } from "next/navigation";

export function useCreateCategory() {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async ({ data }: { data: CategoryFormData }) => {
      const res = await adminCreateCategory(data);
      if (res.success) {
        dispatch(addCategory(res.data));
      }
      return res.success;
    },
  });
}

export function useUpdateCategory() {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: CategoryFormData;
    }) => {
      const res = await adminUpdateCategory(id, data);
      if (res.success) {
        dispatch(updateCategory(res.data));
      }
      return res.success;
    },
  });
}

export function useDeleteCategory() {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await adminDeleteCategory(id);
      if (res.success) {
        dispatch(deleteCategory(id));
      }
      return res.success;
    },
  });
}
