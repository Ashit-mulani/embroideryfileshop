"use client";

import { useState } from "react";
import {
  useGoogleLogin,
  GoogleOAuthProvider,
  CodeResponse,
} from "@react-oauth/google";
import { FcGoogle } from "react-icons/fc";
import { useGoogleAuth } from "@/lib/tanstack/auth-tanstack";
import { SocialBtn } from "@/components/other/SocialBtn";
import { useRouter, useSearchParams } from "next/navigation";

export const dynamic = "force-dynamic";

const GoogleLoginBtn = () => {
  const { mutateAsync, isPending, isError, error } = useGoogleAuth();

  const [googleError, setGoogleError] = useState("");

  const searchParams = useSearchParams();

  const router = useRouter();

  const handleGoogleResponse = async (result: CodeResponse) => {
    if (result?.code) {
      const success = await mutateAsync({ code: result.code });

      if (success) {
        const redirect = searchParams.get("redirect");
        router.replace(redirect || "/");
      }
    }
  };

  const googleLogin = useGoogleLogin({
    onSuccess: handleGoogleResponse,
    onError: (err) => {
      setGoogleError("Google login Failed");
    },
    flow: "auth-code",
  });

  return (
    <>
      <SocialBtn
        icon={<FcGoogle />}
        name={"Google"}
        onClick={() => (setGoogleError(""), googleLogin())}
        isLoding={isPending}
      />
      {isError && (
        <span className="flex items-center justify-center text-[13px] font-medium text-red-500">
          {error?.message}
        </span>
      )}
      {googleError && (
        <span className="flex items-center justify-center text-[13px] font-medium text-red-500">
          {googleError}
        </span>
      )}
    </>
  );
};

const Google = () => {
  return (
    <GoogleOAuthProvider
      clientId={(process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID as string) || ""}
    >
      <GoogleLoginBtn />
    </GoogleOAuthProvider>
  );
};

export default Google;
