"use client";

import Google from "@/components/mod/auth/Google";
import { Input } from "@/components/ui/input";
import SendBtn from "@/components/other/SendBtn";
import { useForm } from "react-hook-form";
import FormHeader from "@/components/other/FormHeader";
import { useEmailAuth } from "@/lib/tanstack/auth-tanstack";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

type SignUpFormValues = {
  email: string;
};

const SignUpContent = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormValues>();

  const searchParams = useSearchParams();

  const router = useRouter();

  const redirect = searchParams.get("redirect");

  const { mutateAsync, isPending, isError, error } = useEmailAuth();

  const singUpWithEmail = async (data: SignUpFormValues) => {
    const success = await mutateAsync(data);
    if (success) {
      if (redirect) {
        router.push(`/auth/verify?redirect=${redirect}`);
      } else {
        router.push(`/auth/verify`)
      }
    }
  };

  return (
    <div className="flex w-80 flex-col gap-8">
      <div className="flex flex-col items-start gap-1.5">
        <FormHeader />
        <p className="p-0.5 text-xs font-medium text-zinc-700">
          Sign up with email or continue with a social. Quick, simple, and
          secure.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <form
          onSubmit={handleSubmit(singUpWithEmail)}
          className="flex items-center justify-center gap-3"
        >
          <Input
            className="p-5.5 text-sm placeholder:text-sm"
            type="email"
            placeholder="Email"
            {...register("email", {
              required: "Email is required",
            })}
          />
          <SendBtn isLoading={isPending} type="submit" />
        </form>
        {errors.email && (
          <span className="flex items-center justify-center text-xs font-medium text-red-500">
            {errors?.email?.message}
          </span>
        )}
        <div className="flex items-center justify-center gap-1">
          <span className="flex-1 border-t"></span>
          <span className="-mt-1 shrink-0 text-xs font-medium text-zinc-500/50">
            or continue with
          </span>
          <span className="flex-1 border-t"></span>
        </div>
        <div className="flex flex-col items-center justify-center gap-2">
          <Google />
        </div>
        {isError && (
          <span className="flex items-center justify-center text-[13px] font-medium text-red-500">
            {error?.message}
          </span>
        )}
      </div>
      <div className="flex items-center justify-end gap-2 text-[10px] font-medium text-zinc-400">
        <p className="flex items-center gap-2">
          <span className="hover:text-blue-600 hover:underline">
            Terms of Use
          </span>
          |
          <span className="hover:text-blue-600 hover:underline">
            Privacy Policy
          </span>
        </p>
      </div>
    </div>
  );
};

const SignUp = () => {
  return (
    <Suspense fallback={null}>
      <SignUpContent />
    </Suspense>
  );
};

export default SignUp;
