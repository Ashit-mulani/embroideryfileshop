import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CategorySlice } from "@/types/slice-type";

interface AdminCategoryState {
  categories: CategorySlice[];
}

const initialState: AdminCategoryState = {
  categories: [],
};

const adminCategorySlice = createSlice({
  name: "adminCategory",
  initialState,
  reducers: {
    setAdminCategories(state, action: PayloadAction<CategorySlice[]>) {
      state.categories = action.payload;
    },
    addCategory(state, action: PayloadAction<CategorySlice>) {
      state.categories.push(action.payload);
    },
    updateCategory(state, action: PayloadAction<CategorySlice>) {
      const index = state.categories.findIndex(
        (cat) => cat._id === action.payload._id
      );
      if (index !== -1) {
        state.categories[index] = {
          ...state.categories[index],
          ...action.payload,
        };
      }
    },
    deleteCategory(state, action: PayloadAction<string>) {
      state.categories = state.categories.filter(
        (cat) => cat._id !== action.payload
      );
    },
  },
});

export const {
  setAdminCategories,
  addCategory,
  updateCategory,
  deleteCategory,
} = adminCategorySlice.actions;

export default adminCategorySlice.reducer;
