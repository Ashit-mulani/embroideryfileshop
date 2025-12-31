import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./slice/user-slice";
import adminCategorySlice from "./slice/admin/category-slice";
import adminProductSlice from "./slice/admin/product-slice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    adminCategory: adminCategorySlice,
    adminProduct: adminProductSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
