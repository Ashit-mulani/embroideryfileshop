import { useQuery, useMutation } from "@tanstack/react-query";
import { useAppDispatch } from "../providers/redux-provider";
import { setUser } from "../store/slice/user-slice";
import {
  admin,
  adminAuth,
  adminAuthVerify,
  changeAdminEMail,
} from "@/api/admin-auth-api";
import { ResponseData } from "@/types/route-type";

export const useAdminAuth = () => {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async (data: { email: string }) => {
      const res: ResponseData = await adminAuth(data);
      if (res) {
        if (res.data) {
          dispatch(setUser(res.data));
        }
        return res.success;
      }
    },
  });
};

export const useAdminAuthVerify = () => {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async (data: { email: string; otpCode: string }) => {
      const res: ResponseData = await adminAuthVerify(data);
      if (res) {
        if (res.data) {
          dispatch(setUser(res.data));
        }
        return res.success;
      }
    },
  });
};

export const useGetAdmin = () => {
  const dispatch = useAppDispatch();
  return useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      const res: ResponseData = await admin();
      if (res) {
        if (res.data) {
          dispatch(setUser(res.data));
        }
        return res.success;
      }
    },
    refetchOnWindowFocus: false,
  });
};

export const useAdminSendOtpForEmailChaneg = () => {
  return useMutation({
    mutationFn: async (data: { email: string }) => {
      const res: ResponseData = await adminAuth(data);
      if (res) {
        return res.success;
      }
    },
  });
};

export const useChangeAdminEmail = () => {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async (data: {
      email: string;
      otpCode: string;
      newEmail: string;
    }) => {
      const res: ResponseData = await changeAdminEMail(data);
      if (res) {
        if (res.data) {
          dispatch(setUser(res.data));
        }
        return res.success;
      }
    },
  });
};
