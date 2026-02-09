"use client";

import { Input } from "@/components/ui/input";
import SendBtn from "@/components/other/SendBtn";
import { useForm } from "react-hook-form";
import FormHeader from "@/components/other/FormHeader";
import { useRouter } from "next/navigation";
import { useAdminAuth } from "@/lib/tanstack/admin-auth-tanstack";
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

  const router = useRouter();

  const { mutateAsync, isPending, isError, error } = useAdminAuth();

  const singUpWithEmail = async (data: SignUpFormValues) => {
    const success = await mutateAsync(data);
    if (success) {
      router.push("/admin/auth/verify");
    }
  };

  return (
    <div className="flex w-70 flex-col gap-8">
      <div className="flex flex-col items-start gap-1.5">
        <FormHeader />
        <p className="p-0.5 text-xs font-medium text-zinc-700">
          Please enter your email to continue as admin.
        </p>
      </div>
      <div className="flex flex-col gap-6">
        <form
          onSubmit={handleSubmit(singUpWithEmail)}
          className="flex items-end justify-center gap-3"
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
        {isError && (
          <span className="flex items-center justify-center text-[13px] font-medium text-red-500">
            {error?.message}
          </span>
        )}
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
