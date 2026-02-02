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
      action: PayloadAction<{ id: string; data: ProductSlice }>,
    ) {
      const { id, data } = action.payload;

      const index = state.adminProducts.findIndex((p) => p._id === id);
      if (index !== -1) {
        state.adminProducts[index] = data;
      }
    },
    updateAdminProductImages(
      state,
      action: PayloadAction<{ id: string; images: string[]; updatedAt?: string }>
    ) {
      const { id, images, updatedAt } = action.payload;
      const index = state.adminProducts.findIndex(p => p._id === id);
      if (index !== -1) {
        state.adminProducts[index] = {
          ...state.adminProducts[index],
          images: [...images],
          updatedAt,
        };
      }
    },
    deleteAdminProduct(state, action: PayloadAction<{ id: string }>) {
      const { id } = action.payload;
      const index = state.adminProducts.findIndex((p) => p._id === id);
      if (index !== -1) {
        state.adminProducts.splice(index, 1);
      }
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
  updateAdminProductImages,
  deleteAdminProduct,
  clearAdminProducts,
} = adminProductSlice.actions;

export default adminProductSlice.reducer;
