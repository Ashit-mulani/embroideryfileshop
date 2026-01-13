import { addToCart, removeFromCart } from "@/api/user-cart-api";
import { useMutation } from "@tanstack/react-query";
import { useAppDispatch } from "../providers/redux-provider";
import { setCart, removeIteamFromCart } from "../store/slice/user/cart-slice";

export function useAddToCart() {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await addToCart(id);
      if (res.success) {
        dispatch(setCart(res?.data?.productIds));
        return res.success;
      }
    },
  });
}

export function useRemoveFromCart() {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await removeFromCart(id);
      if (res.success) {
        dispatch(removeIteamFromCart(id));
        return res.success;
      }
    },
  });
}
