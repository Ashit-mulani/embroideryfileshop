import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface layoutState {
  categories: any[];
}

const initialState: layoutState = {
  categories: [],
};

export const layoutSlice = createSlice({
  name: "layout",
  initialState,
  reducers: {
    setCategories: (state, action: PayloadAction<any[]>) => {
      state.categories = action.payload;
    },
  },
});

export const { setCategories } = layoutSlice.actions;
export default layoutSlice.reducer;
