import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { OrderSlice } from "@/types/slice-type";

interface AdminOrdersState {
    orders: OrderSlice[] | null;
}

const initialState: AdminOrdersState = {
    orders: null,
};

export const adminOrdersSlice = createSlice({
    name: "adminOrders",
    initialState,

    reducers: {
        setAdminOrders(state, action: PayloadAction<OrderSlice[]>) {
            state.orders = action.payload;
        },
        updateAdminOrderStatus(
            state,
            action: PayloadAction<{ orderId: string; status: "PENDING" | "SUCCESS" | "FAILED" | "CREATED" }>
        ) {
            const { orderId, status } = action.payload;
            if (!state.orders) return;
            const order = state.orders.find((order) => order._id === orderId);
            if (order && order.status) {
                order.status = status;
            }
        },
    },
});

export const { setAdminOrders, updateAdminOrderStatus } = adminOrdersSlice.actions;
export default adminOrdersSlice.reducer;
