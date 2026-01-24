import { updateProfile } from "@/api/user-profile-api";
import { useMutation } from "@tanstack/react-query";

import { useAppDispatch } from "../providers/redux-provider";
import { setUser } from "../store/slice/user-slice";

type UpdateProfileVariables = {
  name: string;
  profilePhoto: File | "1";
};

export function useUpdateProfile() {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async (data: UpdateProfileVariables) => {
      const res = await updateProfile(data);
      if (res.success) {
        dispatch(setUser(res.data));
        return res.success;
      }
    },
  });
}
