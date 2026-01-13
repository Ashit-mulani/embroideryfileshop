import { useMutation } from "@tanstack/react-query";
import { adminUpdateLayout } from "@/api/admin-layout-api";
import type { LayoutFormData } from "@/types/form";
import { useAppDispatch } from "../providers/redux-provider";

export function useAdminUpdateLayout() {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async (data: LayoutFormData) => {
      const res = await adminUpdateLayout(data);
      if (res.success) {
        return res.data;
      }
    },
  });
}
