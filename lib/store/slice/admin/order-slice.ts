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
    },
});

export const { setAdminOrders } = adminOrdersSlice.actions;
export default adminOrdersSlice.reducer;
