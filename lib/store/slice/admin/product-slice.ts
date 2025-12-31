import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProductSlice } from "@/types/slice-type";

interface AdminProductState {
  adminProducts: ProductSlice[];
}

const adminInitialState: AdminProductState = {
  adminProducts: [],
};

const adminProductSlice = createSlice({
  name: "adminProduct",
  initialState: adminInitialState,
  reducers: {
    setAdminProducts(state, action: PayloadAction<ProductSlice[]>) {
      state.adminProducts = action.payload;
    },
    addAdminProduct(state, action: PayloadAction<ProductSlice>) {
      state.adminProducts.push(action.payload);
    },
    updateAdminProduct(
      state,
      action: PayloadAction<{ index: number; product: ProductSlice }>,
    ) {
      const { index, product } = action.payload;
      if (state.adminProducts[index]) {
        state.adminProducts[index] = product;
      }
    },
    deleteAdminProduct(state, action: PayloadAction<number>) {
      state.adminProducts.splice(action.payload, 1);
    },
    clearAdminProducts(state) {
      state.adminProducts = [];
    },
  },
});

export const {
  setAdminProducts,
  addAdminProduct,
  updateAdminProduct,
  deleteAdminProduct,
  clearAdminProducts,
} = adminProductSlice.actions;

export default adminProductSlice.reducer;
