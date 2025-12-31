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
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/lib/providers/redux-provider";
import { useChangeAdminEmail } from "@/lib/tanstack/admin-auth-tanstack";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type SignUpFormValues = {
  otp: string;
  newEmail: string;
};

const ChangeAdminEmail = () => {
  const {
    control,
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<SignUpFormValues>();

  const router = useRouter();

  const { mutateAsync, isError, error, isPending } = useChangeAdminEmail();

  const { user } = useAppSelector((state) => state.user);

  const verify = async (data: SignUpFormValues) => {
    if (!user?.email) {
      return;
    }
    const success = await mutateAsync({
      otpCode: data.otp,
      email: user?.email as string,
      newEmail: data.newEmail,
    });
    if (success) {
      router.push("/admin/dash");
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
        <div className="flex flex-col gap-2 items-start">
          <form
            className="flex  items-end justify-between w-full gap-3"
            onSubmit={handleSubmit(verify)}
          >
            <div className="flex flex-col gap-4 items-start">
              <div>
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
                <span className="text-xs font-medium text-zinc-500 ml-0.5">
                  One-time password
                </span>
              </div>
              <Input
                className="p-5.5 text-sm placeholder:text-sm"
                type="email"
                placeholder="New Email"
                {...register("newEmail", {
                  required: "New Email is required",
                })}
              />
            </div>
            <SendBtn isLoading={isPending} type="submit" />
          </form>

          {errors.otp && (
            <span className="text-xs flex items-center justify-center font-medium text-red-500">
              {errors.otp?.message}
            </span>
          )}
          {errors.newEmail && (
            <span className="text-xs flex items-center justify-center font-medium text-red-500">
              {errors.newEmail?.message}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 justify-end font-medium"></div>
        {isError && (
          <span className="text-[13px] flex items-center justify-center font-medium text-red-500">
            {error?.message}
          </span>
        )}
      </div>
      <div className="flex items-center justify-between gap-2 text-[10px] font-medium text-zinc-400">
        <Link href={"/admin/dash"}>
          <Button variant="ghost">Back</Button>
        </Link>
      </div>
    </div>
  );
};

export default ChangeAdminEmail;
