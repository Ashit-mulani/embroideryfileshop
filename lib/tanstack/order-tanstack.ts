import { createOrder, getOrders, paymentStatusRecheck, } from "@/api/user-order-api";
import { PayPalDrawerProps } from "@/types/route-type";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useAppDispatch } from "../providers/redux-provider";
import { setOrders, updateOrderStatus } from "../store/slice/user/order-slice";

export function useCreateOrder() {
  return useMutation({
    mutationFn: async ({
      productIds,
      isFromCart,
    }: {
      productIds: string[];
      isFromCart?: boolean;
    }) => {
      const res = await createOrder(productIds, isFromCart);
      if (res.success) {
        const data: PayPalDrawerProps = res.data;
        return data;
      }
    },
  });
}

export function useGetOrders() {
  const dispatch = useAppDispatch();
  return useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      const res = await getOrders();
      if (res.success) {
        dispatch(setOrders(res.data));
        return res.data;
      }
    },
  });
}

export function useRecheckOrderStatus() {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async (orderId: string) => {
      const res = await paymentStatusRecheck(orderId);
      if (res.success) {
        if (res.data?.order) {
          dispatch(updateOrderStatus({ orderId, status: res.data.order.status }));
        }
        return res.data;
      }
    }
  });
}
