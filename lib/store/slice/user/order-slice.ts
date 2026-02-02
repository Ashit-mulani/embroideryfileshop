import { OrderSlice } from "@/types/slice-type";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface OrderState {
  items: OrderSlice[];
}

const initialState: OrderState = {
  items: [],
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    setOrders(state, action: PayloadAction<OrderSlice[]>) {
      state.items = action.payload;
    },
    updateOrderStatus(
      state,
      action: PayloadAction<{ orderId: string; status: "PENDING" | "SUCCESS" | "FAILED" | undefined }>
    ) {
      const { orderId, status } = action.payload;
      const order = state.items.find((order) => order._id === orderId);
      if (order && order.status) {
        order.status = status;
      }
    },
  },
});

export const { setOrders, updateOrderStatus } = orderSlice.actions;

export default orderSlice.reducer;
