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
  },
});

export const { setOrders } = orderSlice.actions;

export default orderSlice.reducer;
