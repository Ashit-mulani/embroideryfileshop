"use client";

import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/lib/providers/redux-provider";
import { useGetAdmin } from "@/lib/tanstack/admin-auth-tanstack";

export default function AdminAuth({ children }: { children: ReactNode }) {
  const router = useRouter();

  const { isPending } = useGetAdmin();

  const { user } = useAppSelector((state) => state.user);

  useEffect(() => {
    if (!isPending && (!user || !user.isAdmin)) {
      router.replace("/admin/auth");
    }
  }, [isPending, user, router]);

  if (isPending) {
    return null;
  }

  if (!user || !user.isAdmin) {
    return null;
  }

  return children;
}
