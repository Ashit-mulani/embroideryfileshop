import { useQuery } from "@tanstack/react-query";
import { layoutCategories } from "@/api/user-layout-api";
import { useAppDispatch } from "../providers/redux-provider";
import { setCategories } from "../store/slice/user/layout-slice";

export const useLayoutCategories = async () => {
  const dispatch = useAppDispatch();
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await layoutCategories();
      if (res.success) {
        dispatch(setCategories(res.data.categories));
      }
      return res.success;
    },
    staleTime: 10 * 60 * 1000,
  });
};
