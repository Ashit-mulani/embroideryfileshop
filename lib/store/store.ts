import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./slice/user-slice";
import adminCategorySlice from "./slice/admin/category-slice";
import adminProductSlice from "./slice/admin/product-slice";
import layoutSlice from "./slice/user/layout-slice";
import adminLayoutSlice from "./slice/admin/layout-slice";
import cartReducer from "./slice/user/cart-slice";
import wishListReducer from "./slice/user/wishList-slice";
import orderSlice from "./slice/user/order-slice";
import adminUsersSlice from "./slice/admin/user-slice";
import adminOrdersSlice from "./slice/admin/order-slice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    adminCategory: adminCategorySlice,
    adminProduct: adminProductSlice,
    layout: layoutSlice,
    adminLayout: adminLayoutSlice,
    cart: cartReducer,
    wishList: wishListReducer,
    order: orderSlice,
    adminUsers: adminUsersSlice,
    adminOrders: adminOrdersSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
