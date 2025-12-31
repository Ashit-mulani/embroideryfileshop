"use client";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import SendBtn from "@/components/other/SendBtn";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { useForm, Controller } from "react-hook-form";
import FormHeader from "@/components/other/FormHeader";
import Link from "next/link";
import { useEmailVerify } from "@/lib/tanstack/auth-tanstack";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/lib/providers/redux-provider";
import { useAdminAuthVerify } from "@/lib/tanstack/admin-auth-tanstack";

type SignUpFormValues = {
  otp: string;
};

const Verify = ({ forAdmin = false }: { forAdmin?: boolean }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormValues>();

  const router = useRouter();

  const { mutateAsync, isError, error, isPending } = forAdmin
    ? useAdminAuthVerify()
    : useEmailVerify();

  const { user } = useAppSelector((state) => state.user);

  const verify = async (data: SignUpFormValues) => {
    const success = await mutateAsync({
      otpCode: data.otp,
      email: user?.email as string,
    });
    if (success) {
      forAdmin ? router.push("/admin/dash") : router.push("/");
    }
  };

  return (
    <div className="flex flex-col gap-8 w-70">
      <div className="flex flex-col gap-1.5 items-start">
        <FormHeader />
        <p className="text-xs font-medium p-0.5 text-zinc-700">
          Enter the 4-digit code we just sent to{" "}
          {user?.email ? (
            <span className="font-semibold">{user?.email}</span>
          ) : (
            <span className="text-red-600">
              your email address (not found), retry
            </span>
          )}
        </p>
      </div>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1.5 items-start">
          <form
            className="flex items-center justify-between w-full gap-3"
            onSubmit={handleSubmit(verify)}
          >
            <Controller
              name="otp"
              control={control}
              rules={{
                required: "Code is required",
                pattern: {
                  value: /^\d{4}$/,
                  message: "Enter a valid 4-digit code",
                },
              }}
              render={({ field }) => (
                <InputOTP
                  maxLength={4}
                  pattern={REGEXP_ONLY_DIGITS}
                  value={field.value}
                  onChange={field.onChange}
                >
                  <InputOTPGroup className="gap-1">
                    <InputOTPSlot
                      className="rounded-md border p-5.5"
                      index={0}
                    />
                    <InputOTPSlot
                      className="rounded-md border p-5.5"
                      index={1}
                    />
                    <InputOTPSlot
                      className="rounded-md border p-5.5"
                      index={2}
                    />
                    <InputOTPSlot
                      className="rounded-md border p-5.5"
                      index={3}
                    />
                  </InputOTPGroup>
                </InputOTP>
              )}
            />
            <SendBtn isLoading={isPending} type="submit" />
          </form>
          <span className="text-xs font-medium text-zinc-500 ml-0.5">
            One-time password
          </span>
          {errors.otp && (
            <span className="text-xs flex items-center justify-center font-medium text-red-500">
              {errors.otp?.message}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 justify-end font-medium">
          <span className="text-xs text-zinc-500">Didn't receive a code ?</span>
          <Link
            href={forAdmin ? "/admin/auth" : "/auth"}
            className="text-xs hover:underline text-blue-600 cursor-pointer"
          >
            Retry
          </Link>
        </div>
        {isError && (
          <span className="text-[13px] flex items-center justify-center font-medium text-red-500">
            {error?.message}
          </span>
        )}
      </div>
    </div>
  );
};

export default Verify;
