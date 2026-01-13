import { CartProduct } from "@/types/route-type";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CartState {
  items: CartProduct[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCart(state, action: PayloadAction<CartProduct[]>) {
      state.items = action.payload;
    },

    // ADD item (ignore if already exists)
    addIteamToCart(state, action: PayloadAction<CartProduct>) {
      const exists = state.items.some(
        (item) => item._id === action.payload._id,
      );
      if (!exists) {
        state.items.push(action.payload);
      }
    },

    // REMOVE item
    removeIteamFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item._id !== action.payload);
    },
  },
});

export const { setCart, addIteamToCart, removeIteamFromCart } =
  cartSlice.actions;

export default cartSlice.reducer;
