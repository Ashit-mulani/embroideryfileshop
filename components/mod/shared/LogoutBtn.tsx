"use client";

import { Loader } from "@/components/other/Loader";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/lib/providers/redux-provider";
import { useLogout } from "@/lib/tanstack/auth-tanstack";

export default function LogoutBtn({
  variant,
}: {
  variant?:
    | "link"
    | "default"
    | "outline"
    | "secondary"
    | "ghost"
    | "destructive"
    | null
    | undefined;
}) {
  const { mutateAsync, isPending } = useLogout();

  const { user } = useAppSelector((state) => state.user);

  if (!user) {
    return null;
  }

  return (
    <>
      <Button
        disabled={isPending}
        variant={variant ? variant : "default"}
        onClick={() => mutateAsync()}
      >
        {isPending && <Loader />} Logout
      </Button>
    </>
  );
}
