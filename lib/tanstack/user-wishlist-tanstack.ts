import { addToWishlist, removeFromWishlist } from "@/api/user-wishlist-api";
import { useMutation } from "@tanstack/react-query";
import { useAppDispatch } from "../providers/redux-provider";
import {
  removeIteamFromWishList,
  setWishList,
} from "../store/slice/user/wishList-slice";

export function useAddToWishlist() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await addToWishlist(id);
      if (res.success) {
        dispatch(setWishList(res.data?.productIds));
        return res.data;
      }
    },
  });
}

export function useRemoveFromWishlist() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await removeFromWishlist(id);
      if (res.success) {
        dispatch(removeIteamFromWishList(id));
        return res.data;
      }
    },
  });
}
