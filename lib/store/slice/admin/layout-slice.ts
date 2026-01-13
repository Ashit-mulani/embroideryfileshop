import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { LayoutDataRes } from "@/types/route-type";

interface AdminLayoutState {
  layout: LayoutDataRes | null;
}

const initialState: AdminLayoutState = {
  layout: null,
};

export const adminLayoutSlice = createSlice({
  name: "adminLayout",
  initialState,
  reducers: {
    setAdminLayout(state, action: PayloadAction<LayoutDataRes>) {
      state.layout = action.payload;
    },
  },
});

export const { setAdminLayout } = adminLayoutSlice.actions;
export default adminLayoutSlice.reducer;
