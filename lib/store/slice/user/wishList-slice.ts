import { CartProduct } from "@/types/route-type";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface WishListState {
  items: CartProduct[];
}

const initialState: WishListState = {
  items: [],
};

const wishListSlice = createSlice({
  name: "wishList",
  initialState,
  reducers: {
    setWishList(state, action: PayloadAction<CartProduct[]>) {
      state.items = action.payload;
    },

    // ADD item (ignore if already exists)
    addIteamToWishList(state, action: PayloadAction<CartProduct>) {
      const exists = state.items.some(
        (item) => item._id === action.payload._id,
      );
      if (!exists) {
        state.items.push(action.payload);
      }
    },

    // REMOVE item
    removeIteamFromWishList(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item._id !== action.payload);
    },
  },
});

export const { setWishList, addIteamToWishList, removeIteamFromWishList } =
  wishListSlice.actions;

export default wishListSlice.reducer;
