"use client";

import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from "@/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { useForm, Controller } from "react-hook-form";
import FormHeader from "@/components/other/FormHeader";
import Link from "next/link";
import { useEmailVerify } from "@/lib/tanstack/auth-tanstack";
import { useRouter, useSearchParams } from "next/navigation";
import { useAppSelector } from "@/lib/providers/redux-provider";
import { useAdminAuthVerify } from "@/lib/tanstack/admin-auth-tanstack";
import { useRef, useEffect, Suspense } from "react";
import { Loader } from "@/components/other/Loader";

type SignUpFormValues = {
    otp: string;
}

const VerifyContent = ({ forAdmin = false }: { forAdmin?: boolean }) => {
    const {
        control,
        watch,
        formState: { errors },
        trigger,
    } = useForm<SignUpFormValues>();

    const router = useRouter();

    const { mutateAsync, isError, error, isPending } = forAdmin
        ? useAdminAuthVerify()
        : useEmailVerify();

    const { user } = useAppSelector((state) => state.user);

    const requested = useRef(false);

    const searchParams = useSearchParams()

    const redirect = searchParams.get('redirect')

    useEffect(() => {
        const otp = watch("otp");
        if (otp && otp.length === 4 && /^\d{4}$/.test(otp) && !requested.current) {
            requested.current = true;
            trigger("otp").then(async (isValid) => {
                if (isValid) {
                    const data = { otp };
                    const success = await mutateAsync({
                        otpCode: data.otp,
                        email: user?.email as string,
                    });
                    if (success) {
                        if (forAdmin) {
                            router.push("/admin/dash");
                        } else {

                            router.replace(redirect || "/");
                        }
                    }
                }
                if (!isValid) {
                    requested.current = false;
                }
            });
        } else if (!otp || otp.length < 4) {
            requested.current = false;
        }
    }, [watch("otp"), mutateAsync, router, trigger, user, forAdmin, redirect]);

    return (
        <div className="flex w-60 flex-col gap-8">
            <div className="flex flex-col items-start gap-1.5">
                <FormHeader />
                <p className="p-0.5 text-xs font-medium text-zinc-700">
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
                <div className="flex flex-col items-start gap-1.5">
                    <form
                        className="flex w-full items-center justify-between gap-3"
                        onSubmit={(e) => e.preventDefault()}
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
                                    value={field.value || ""}
                                    onChange={(val) => {
                                        field.onChange(val);
                                    }}
                                    disabled={isPending}
                                >
                                    <InputOTPGroup className="gap-4">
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
                    </form>
                    <span className="ml-0.5 text-xs font-medium text-zinc-500">
                        One-time password
                    </span>
                    {errors.otp && (
                        <span className="flex items-center justify-center text-xs font-medium text-red-500">
                            {errors.otp?.message}
                        </span>
                    )}
                </div>
                <div className="flex items-center justify-end gap-1.5 font-medium">
                    <span className="text-xs text-zinc-500">Didn't receive a code ?</span>
                    <Link
                        aria-disabled={isPending}
                        href={
                            forAdmin
                                ? "/admin/auth"
                                : redirect
                                    ? `/auth?redirect=${redirect}`
                                    : "/auth"
                        }
                        className="cursor-pointer text-xs text-blue-600 hover:underline"
                    >
                        {isPending ? <Loader /> : "Retry"}
                    </Link>
                </div>
                {isError && (
                    <span className="flex items-center justify-center text-[13px] font-medium text-red-500">
                        {error?.message}
                    </span>
                )}
            </div>
        </div>
    );
};

const Verify = (props: { forAdmin?: boolean }) => {
    return (
        <Suspense fallback={null}>
            <VerifyContent {...props} />
        </Suspense>
    );
};

export default Verify;

