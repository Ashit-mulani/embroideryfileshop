import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserSlice } from "@/types/slice-type";

interface AdminUsersState {
    users: UserSlice[] | null;
}

const initialState: AdminUsersState = {
    users: null,
};

export const adminUsersSlice = createSlice({
    name: "adminUsers",
    initialState,

    reducers: {
        setAdminUsers(state, action: PayloadAction<UserSlice[]>) {
            state.users = action.payload;
        },
    },
});

export const { setAdminUsers } = adminUsersSlice.actions;
export default adminUsersSlice.reducer;
