"use client";

import { Loader } from "@/components/other/Loader";
import { Button } from "@/components/ui/button";
import { Button as Btn } from "@/components/ui/moving-border";
import { useAppSelector } from "@/lib/providers/redux-provider";
import {
  useAddToCart,
  useRemoveFromCart,
} from "@/lib/tanstack/user-cart-tanstack";
import {
  useAddToWishlist,
  useRemoveFromWishlist,
} from "@/lib/tanstack/user-wishlist-tanstack";
import { ProductSlice } from "@/types/slice-type";
import {
  CheckCheck,
  Heart,
  HeartPlus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { ReactNode, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useCreateOrder } from "@/lib/tanstack/order-tanstack";
import PayPalDrawer from "../auth/PayPalDrawer";
import { toast } from "sonner";

type SizeType =
  | "icon-sm"
  | "icon"
  | "default"
  | "sm"
  | "lg"
  | "icon-xs"
  | "icon-lg"
  | null
  | undefined;

function useUser() {
  const user = useAppSelector((state) => state?.user?.user);
  return user;
}

export const AddtoWishList = ({
  product,
  children,
  size = "icon-sm",
}: {
  product: ProductSlice;
  children?: ReactNode;
  size?: SizeType;
}) => {
  const { mutateAsync, isPending } = useAddToWishlist();
  const { items } = useAppSelector((state) => state?.wishList);
  const router = useRouter();
  const user = useUser();
  const pathname = usePathname()

  const productId = product?._id;
  const alreadyInWishList = !!(
    Array.isArray(items) &&
    productId &&
    items.find((item) => item?._id === productId)
  );

  // Tooltip text logic
  const tooltipText = !user
    ? "Sign in to add to wishlist"
    : alreadyInWishList
      ? "Already in wishlist"
      : "Add to wishlist";

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          onClick={(e) => {
            e.preventDefault();
            if (!user) {
              router.push(`/auth?redirect=${encodeURIComponent(pathname)}`);
              return;
            }
            if (alreadyInWishList) return;
            if (product && product?._id) {
              mutateAsync(product?._id);
            }
          }}
          size={size}
          className={`no-loader smooth absolute top-1 right-1 z-10 rounded-full`}
          variant={"secondary"}
          disabled={isPending}
        >
          <span
            className={`smooth rounded-full p-1 transition-colors duration-150 ${alreadyInWishList
              ? "bg-[#ef4444] text-white"
              : "hover:bg-[#ef4444] hover:text-white active:bg-[#ef4444] active:text-white"
              }`}
          >
            {isPending ? (
              <Loader />
            ) : children ? (
              children
            ) : alreadyInWishList ? (
              <Heart />
            ) : (
              <HeartPlus className="h-4 w-4" />
            )}
          </span>
        </Button>
      </TooltipTrigger>
      <TooltipContent>{tooltipText}</TooltipContent>
    </Tooltip>
  );
};

export const AddToCart = ({
  product,
  children,
  size = "icon-sm",
}: {
  product: ProductSlice;
  children?: ReactNode;
  size?: SizeType;
}) => {
  const { mutateAsync, isPending } = useAddToCart();
  const { items } = useAppSelector((state) => state.cart);
  const router = useRouter();
  const user = useUser();
  const pathname = usePathname()

  const productId = product?._id;
  const alreadyInCart = !!(
    Array.isArray(items) &&
    productId &&
    items.find((item) => item?._id === productId)
  );

  const tooltipText = alreadyInCart ? "Already in cart" : "Add to cart";

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (!user) {
              router.push(`/auth?redirect=${encodeURIComponent(pathname)}`);
              return;
            }
            if (alreadyInCart) return;
            if (product && product?._id) {
              mutateAsync(product?._id);
            }
          }}
          variant={alreadyInCart ? "outline" : "default"}
          disabled={isPending}
          size={size}
          className="no-loader smooth rounded-full hover:scale-105 active:scale-105"
        >
          {isPending ? (
            <Loader />
          ) : children ? (
            children
          ) : alreadyInCart ? (
            <CheckCheck />
          ) : (
            <ShoppingBag />
          )}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{tooltipText}</TooltipContent>
    </Tooltip>
  );
};

export const AddtoCartTwo = ({
  product,
  children,
}: {
  product: ProductSlice;
  children?: ReactNode;
}) => {
  const { mutateAsync, isPending } = useAddToCart();
  const { items } = useAppSelector((state) => state.cart);
  const router = useRouter();
  const user = useUser();
  const pathname = usePathname()

  const productId = product?._id;
  const alreadyInCart = !!(
    Array.isArray(items) &&
    productId &&
    items.find((item) => item?._id === productId)
  );

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!user) {
          router.push(`/auth?redirect=${encodeURIComponent(pathname)}`);
          return;
        }
        if (alreadyInCart) return;
        if (product && product?._id) {
          mutateAsync(product?._id);
        }
      }}
      className="no-loader smooth bg-custom-color flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-sm text-white hover:scale-103 active:scale-97"
      disabled={isPending}
    >
      {alreadyInCart ? (
        <>
          <CheckCheck size={16} />
          {children ? children : "Already In Cart"}
        </>
      ) : (
        <>
          {isPending ? <Loader /> : <ShoppingBag size={16} />}
          {children ? children : "Add To Cart"}
        </>
      )}
    </button>
  );
};

export const BuyNow = ({
  product,
  children,
  size = undefined,
}: {
  product: ProductSlice;
  children?: ReactNode;
  size?: SizeType;
}) => {
  const router = useRouter();
  const user = useUser();
  const pathname = usePathname()

  const [open, setOpen] = useState(false);

  const { mutateAsync, isPending, isError, error, data } = useCreateOrder();

  const handleClick = async (e: React.MouseEvent) => {
    if (isPending) return;
    if (!user) {
      e.preventDefault();
      router.push(`/auth?redirect=${encodeURIComponent(pathname)}`);
      return;
    }
    if (product && product._id) {
      await mutateAsync({ productIds: [product._id] })
        .then(() => setOpen(true))
        .catch(() => {
          toast.error(
            (isError && error && error.message) || "failed to create order",
          );
        });
    }
  };

  return (
    <>
      <Btn
        className="no-loader smooth bg-primary text-accent-foreground flex shrink-0 cursor-pointer items-center gap-2 border-none px-8 py-2.5 hover:scale-103 active:scale-97"
        onClick={handleClick}
      >
        {isPending && <Loader />} {children ? children : "Buy Now"}
      </Btn>
      <PayPalDrawer
        onOpenChange={setOpen}
        open={open}
        currency={data?.currency}
        order={data?.order}
        paypalOrderId={data?.paypalOrderId}
      />
    </>
  );
};

export const RemoveFromCart = ({
  product,
  children,
  size = "icon-sm",
}: {
  product: ProductSlice;
  children?: ReactNode;
  size?: SizeType;
}) => {
  const { mutateAsync, isPending } = useRemoveFromCart();
  const router = useRouter();
  const user = useUser();

  const pathname = usePathname()

  return (
    <Button
      onClick={() => {
        if (!user) {
          router.push(`/auth?redirect=${encodeURIComponent(pathname)}`);
          return;
        }
        if (product && product?._id) {
          mutateAsync(product._id);
        }
      }}
      disabled={isPending}
      size={size}
      variant="secondary"
      className="smooth hover:bg-red-500/10 hover:text-red-500"
    >
      {isPending ? <Loader /> : children ? children : <Trash2 />}
    </Button>
  );
};

export const RemoveFromWishList = ({
  product,
  children,
  size = "icon-sm",
}: {
  product: ProductSlice;
  children?: ReactNode;
  size?: SizeType;
}) => {
  const { mutateAsync, isPending } = useRemoveFromWishlist();
  const router = useRouter();
  const user = useUser();

  const pathname = usePathname()

  return (
    <Button
      onClick={() => {
        if (!user) {
          router.push(`/auth?redirect=${encodeURIComponent(pathname)}`);
          return;
        }
        if (product && product?._id) {
          mutateAsync(product._id);
        }
      }}
      disabled={isPending}
      size={size}
      variant="secondary"
      className="smooth hover:bg-red-500/10 hover:text-red-500"
    >
      {isPending ? <Loader /> : children ? children : <Trash2 />}
    </Button>
  );
};

export const BuyNowTwo = ({
  product,
  children,
  size = undefined,
}: {
  product: ProductSlice;
  children?: ReactNode;
  size?: SizeType;
}) => {
  const router = useRouter();
  const user = useUser();

  const pathname = usePathname()

  const [open, setOpen] = useState(false);

  const { mutateAsync, isPending, isError, error, data } = useCreateOrder();

  const handleClick = async (e: React.MouseEvent) => {
    if (isPending) return;
    if (!user) {
      e.preventDefault();
      router.push(`/auth?redirect=${encodeURIComponent(pathname)}`);
      return;
    }
    if (product && product._id) {
      await mutateAsync({ productIds: [product._id] })
        .then(() => setOpen(true))
        .catch(() => {
          toast.error(
            (isError && error && error.message) || "failed to create order",
          );
        });
    }
  };
  return (
    <>
      <Button
        disabled={isPending}
        className="smooth bg-custom-color hover:bg-custom-color smooth rounded-full px-4 font-medium text-white hover:scale-103 hover:text-white"
        onClick={handleClick}
      >
        {isPending && <Loader />} {children ? children : "Buy Now"}
      </Button>
      <PayPalDrawer
        onOpenChange={setOpen}
        open={open}
        currency={data?.currency}
        order={data?.order}
        paypalOrderId={data?.paypalOrderId}
      />
    </>
  );
};
