"use client";

import { useEffect, useRef, useState } from "react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { loadPayPalSDK } from "@/lib/services/PayPal";
import { PayPalDrawerProps, OrderType } from "@/types/route-type";
import { CheckCheck, Copy } from "lucide-react";
import { toast } from "sonner";
import { getOrderById, updateOrderStatus } from "@/api/user-order-api";
import { useAppDispatch } from "@/lib/providers/redux-provider";
import { setCart } from "@/lib/store/slice/user/cart-slice";
import { useRouter } from "next/navigation";

export default function PayPalDrawer({
  open,
  onOpenChange,
  paypalOrderId,
  currency,
  order,
}: PayPalDrawerProps) {
  const renderedRef = useRef(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const paypalWrapperRef = useRef<HTMLDivElement | null>(null);
  const pollIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const router = useRouter();

  function showProcessingUI() {
    overlayRef.current?.classList.remove("hidden");
    overlayRef.current?.classList.add("flex");
    paypalWrapperRef.current?.classList.add("opacity-0", "pointer-events-none");
    startOrderPolling();
  }

  function hideProcessingUI() {
    overlayRef.current?.classList.add("hidden");
    overlayRef.current?.classList.remove("flex");
    paypalWrapperRef.current?.classList.remove(
      "opacity-0",
      "pointer-events-none",
    );
    stopOrderPolling();
  }

  const dispatch = useAppDispatch();

  function startOrderPolling() {
    if (!order?._id) return;
    if (pollIntervalRef.current) return;
    pollIntervalRef.current = setInterval(async () => {
      try {
        const res = await getOrderById(order._id);
        const orderd = res.data;
        if (orderd?.status === "SUCCESS") {
          toast.success("Payment completed successfully 🎉", {
            style: {
              background: "#16a34a",
              color: "#fff",
              fontWeight: "600",
            },
            className: "border-0 shadow-lg",
            duration: 4000,
          });
          onOpenChange(false);
          stopOrderPolling();
          if (order?.isFromCart) {
            dispatch(setCart([]));
          }
          router.push("/user/profile#order");
        }
        if (orderd?.status === "FAILED") {
          toast.error("Payment failed.", {
            style: {
              background: "#dc2626",
              color: "#fff",
              fontWeight: "600",
            },
            className: "border-0 shadow-lg",
            duration: 4000,
          });
          onOpenChange(false);
          stopOrderPolling();
          router.push("/user/profile#order");
        }
      } catch (err) {
        onOpenChange(false);
      }
    }, 5000);
  }

  function stopOrderPolling() {
    if (pollIntervalRef.current) {
      clearInterval(pollIntervalRef.current);
      pollIntervalRef.current = null;
    }
  }

  useEffect(() => {
    if (!open) {
      renderedRef.current = false;
      stopOrderPolling();
    }
  }, [open, order?._id]);

  useEffect(() => {
    if (!open || !paypalOrderId || !currency) return;
    if (renderedRef.current) return;
    const container = document.getElementById("paypal-button-container");
    if (container) container.innerHTML = "";
    loadPayPalSDK(currency)
      .then(() => {
        const paypal = (window as any).paypal;
        if (!paypal) return;
        renderedRef.current = true;
        paypal
          .Buttons({
            createOrder: () => paypalOrderId,
            onApprove: async (data: any, actions: any) => {
              try {
                await actions.order.capture();
                showProcessingUI();
                await updateOrderStatus(order?._id, "PENDING");
              } catch (error: any) {
                hideProcessingUI();
                toast.error(
                  error?.message
                    ? `Payment failed: ${error.message}`
                    : "Payment could not be completed. Try again.",
                  { id: "paypal" },
                );
              }
            },
            onCancel: () => {
              toast.info("Payment cancelled, try again");
            },
            onError: (error: any) => {
              toast.error(
                error?.message
                  ? `PayPal error: ${error.message}`
                  : "Something went wrong with PayPal. Try again.",
              );
            },
          })
          .render("#paypal-button-container");
      })
      .catch(() =>
        toast.error("Failed to load PayPal. Please refresh and try again."),
      );
  }, [open, paypalOrderId, currency, order?._id]);

  const [copiedOrderId, setCopiedOrderId] = useState<string | null>(null);

  function handleCopyOrderId(orderId?: string) {
    if (!orderId) return;
    navigator.clipboard.writeText(orderId).then(
      () => {
        setCopiedOrderId(orderId);
        setTimeout(() => {
          setCopiedOrderId((current) => (current === orderId ? null : current));
        }, 1500);
      },
      (err) => {
        console.error("Failed to copy:", err);
      },
    );
  }

  function renderOrderInfo(order: OrderType | undefined) {
    if (!order) return null;

    return (
      <div className="border-muted-foreground/10 mb-4 w-full max-w-100 rounded border bg-slate-50 p-4 text-left shadow">
        <div className="mb-3">
          <div className="mb-1 text-base font-semibold">Order Summary</div>
          <div className="text-muted-foreground flex items-end gap-2 text-xs">
            Order ID: <span className="font-mono">{order?._id}</span>{" "}
            <i className="mb-0.5">
              {copiedOrderId === order?._id ? (
                <CheckCheck
                  size={12}
                  className="text-green-500 transition-colors"
                />
              ) : (
                <Copy
                  size={12}
                  className="cursor-pointer text-blue-500 hover:text-blue-700"
                  onClick={() => handleCopyOrderId(order?._id)}
                />
              )}
            </i>
          </div>
          <div className="text-muted-foreground mb-2 text-xs">
            Payment Status:{" "}
            <span className="font-medium">{order?.status || "PENDING"}</span>
          </div>
        </div>
        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>
              {order?.currency || "USD"} {order?.subtotal.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Discount</span>
            <span className="text-green-600">
              {Number(order?.discount || 0).toFixed(2)}%
            </span>
          </div>
          <div className="mt-2 flex justify-between border-t pt-2 font-semibold">
            <span>Total</span>
            <span>
              {order?.currency || "USD"} {order.total.toFixed(2)}
            </span>
          </div>
          <div className="mt-2 flex justify-between border-t pt-2">
            <span>Currency</span>
            <span>{order?.currency || "USD"}</span>
          </div>
        </div>
        <div className="text-muted-foreground mt-2">
          Products:{" "}
          {Array.isArray(order?.productIds) ? order?.productIds?.length : 0}
        </div>
      </div>
    );
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="drawer overflow-x-auto">
        <DrawerHeader>
          <DrawerTitle>Complete Payment</DrawerTitle>
        </DrawerHeader>
        <div className="flex flex-col items-center justify-center px-4 pb-6">
          {order && renderOrderInfo(order)}
          <div
            id="paypal-wrapper"
            ref={paypalWrapperRef}
            className="transition-opacity duration-200 w-full max-w-100   "
          >
            <div
              id="paypal-button-container"
              className="w-full"
            />
          </div>
          <div
            ref={overlayRef}
            className="pointer-events-none absolute inset-0 hidden items-center justify-center bg-white/80 backdrop-blur-sm"
          >
            <PaymentLoader />
          </div>
          <DrawerClose asChild className="absolute top-1 right-4">
            <Button variant="outline" className="mt-4">
              Close
            </Button>
          </DrawerClose>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

export function PaymentLoader() {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className="payment-spinner" />
      <p className="text-muted-foreground text-sm font-medium">
        Processing payment…
      </p>
    </div>
  );
}
