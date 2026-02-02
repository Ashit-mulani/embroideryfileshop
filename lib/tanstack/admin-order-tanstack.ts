import { paymentStatusRecheck } from "@/api/user-order-api";
import { updateAdminOrderStatus } from "../store/slice/admin/order-slice";
import { useMutation } from "@tanstack/react-query";
import { useAppDispatch } from "../providers/redux-provider";

export function useAdminRecheckOrderStatus() {
    const dispatch = useAppDispatch();
    return useMutation({
        mutationFn: async (orderId: string) => {
            const res = await paymentStatusRecheck(orderId);
            if (res.success) {
                if (res.data?.order) {
                    dispatch(updateAdminOrderStatus({ orderId, status: res.data.order.status }));
                }
                return res.data;
            }
        }
    });
}
