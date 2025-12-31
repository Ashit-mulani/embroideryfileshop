"use client";

import { Loader } from "@/components/other/Loader";
import { Button } from "@/components/ui/button";
import { useLogout } from "@/lib/tanstack/auth-tanstack";

export default function LogoutBtn() {
  const { mutateAsync, isPending } = useLogout();

  return (
    <>
      <Button disabled={isPending} onClick={() => mutateAsync()}>
        {isPending && <Loader />} Logout
      </Button>
    </>
  );
}
