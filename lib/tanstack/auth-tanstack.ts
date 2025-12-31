import { useQuery, useMutation } from "@tanstack/react-query";
import { useAppDispatch } from "../providers/redux-provider";
import { setUser } from "../store/slice/user-slice";
import { email, google, me, verify, logout } from "@/api/auth-api";
import { ResponseData } from "@/types/route-type";

export const useEmailAuth = () => {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async (data: { email: string }) => {
      const res: ResponseData = await email(data);
      if (res) {
        if (res.data) {
          dispatch(setUser(res.data));
        }
        return res.success;
      }
    },
  });
};

export const useEmailVerify = () => {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async (data: { email: string; otpCode: string }) => {
      const res: ResponseData = await verify(data);
      if (res) {
        if (res.data) {
          dispatch(setUser(res.data));
        }
        return res.success;
      }
    },
  });
};

export const useGetMe = () => {
  const dispatch = useAppDispatch();
  return useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      const res: ResponseData = await me();
      if (res) {
        if (res.data) {
          dispatch(setUser(res.data));
        }
        return res.success;
      }
    },
  });
};

export const useGoogleAuth = () => {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async (data: { code: string }) => {
      const res: ResponseData = await google(data);
      if (res) {
        if (res.data) {
          dispatch(setUser(res.data));
        }
        return res.success;
      }
    },
  });
};

export const useLogout = () => {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: async () => {
      const res: ResponseData = await logout();
      if (res.success) {
        dispatch(setUser(undefined));
      }
      return res.success;
    },
  });
};
