"use client";

import { useAppDispatch, useAppSelector } from "@/lib/providers/redux-provider";
import { useGetOrders, useRecheckOrderStatus } from "@/lib/tanstack/order-tanstack";
import { Loader } from "@/components/other/Loader";
import { Copy, CheckCheck, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Select,
  SelectItem,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getFile, getOrders } from "@/api/user-order-api";
import { handleDownload } from "@/utils/handleDownload";
import { toast } from "sonner";
import { setOrders } from "@/lib/store/slice/user/order-slice";
import { Badge } from "@/components/tiptap-ui-primitive/badge";
import ReviewModel from "@/components/mod/shared/ReviewModel";
import { PaypalOrderSheet } from "@/components/mod/shared/PaypalOrderSheet";

const OrderData = () => {
  const { items } = useAppSelector((state) => state.order);

  const dispatch = useAppDispatch();

  const [mounted, setMounted] = useState(false);

  const [loading, setLoading] = useState(false);

  const { isLoading } = useGetOrders();

  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const [select, setSelect] = useState("");

  const [showAllOrders, setShowAllOrders] = useState<{
    [orderId: string]: boolean;
  }>({});

  const handleShowAll = (orderId: string) => {
    setShowAllOrders((prev) => ({ ...prev, [orderId]: true }));
  };

  const handleShowLess = (orderId: string) => {
    setShowAllOrders((prev) => ({ ...prev, [orderId]: false }));
  };

  function copyOrderId(id: string) {
    navigator.clipboard.writeText(id).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    });
  }

  const startYear = 2026;
  const currentYear = new Date().getFullYear();

  const years =
    currentYear >= startYear
      ? Array.from(
        { length: currentYear - startYear + 1 },
        (_, i) => currentYear - i,
      )
      : [startYear];

  useEffect(() => {
    setMounted(true);
  }, []);

  const [recheckId, setRecheckId] = useState('')

  const { mutateAsync, isPending, isError, error } = useRecheckOrderStatus();

  const [paypalSheetOpen, setPaypalSheetOpen] = useState(false);

  const [paypalOrderData, setPaypalOrderData] = useState<any>(null);

  const recheck = async (orderId: string) => {
    try {
      const data = await mutateAsync(orderId);
      const paypalOrderData = data?.paypalOrder;
      if (paypalOrderData) {
        setPaypalOrderData(paypalOrderData);
        setPaypalSheetOpen(true);
      }
    } catch (err: any) {
      isError && toast.error(error?.message || "Failed to recheck order status")
    }
  };

  if (!mounted) {
    return null
  }

  if (isLoading || loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader size={25} />
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="text-muted-foreground py-20 text-center">
        You have no orders yet.
      </div>
    );
  }

  const download = async (
    orderId: string,
    productId: string,
  ): Promise<void> => {
    setDownloadingId(productId);
    try {
      const data = await getFile(orderId, productId);
      if (data?.success && data.data && data.data) {
        await handleDownload(data.data, "", undefined);
      } else {
        toast.error("Download url not found.");
      }
    } catch (err: any) {
      toast.error(err?.message || "Failed to download file");
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4">
      <PaypalOrderSheet
        open={paypalSheetOpen}
        onOpenChange={setPaypalSheetOpen}
        paypalOrder={paypalOrderData}
      />
      <div className="flex w-full items-center justify-between">
        <h1 className="text-xl font-semibold">Your Orders</h1>
        <Select
          value={select}
          onValueChange={async (value) => {
            if (value) {
              try {
                setLoading(true);
                let data;
                if (value == "-") {
                  setSelect("");
                  data = await getOrders();
                } else {
                  setSelect(value);
                  data = await getOrders(value);
                }
                if (data.success) {
                  dispatch(setOrders(data.data));
                }
              } catch (error) {
                toast.error("failed to get orders");
              } finally {
                setLoading(false);
              }
            }
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Last 30 day Order" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="-">Last 30 day Order</SelectItem>
            {years.map((year) => (
              <SelectItem key={year} value={String(year)}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-col items-center gap-4">
        {items?.map((o) => {
          const products = o?.productIds;
          const showAll = showAllOrders[o._id] || false;
          const displayedProducts = showAll ? products : products.slice(0, 2);

          return (
            <div
              key={o._id}
              className="flex w-full max-w-xl flex-col overflow-hidden rounded-lg border"
            >
              <div className="flex w-full flex-wrap justify-between gap-2 bg-zinc-500/10 p-2 text-xs">
                <div className="flex flex-col items-start">
                  Order_Id
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground truncate">
                      {" "}
                      {o?._id}
                    </span>
                    <span
                      onClick={() => copyOrderId(o._id)}
                      className="text-muted-foreground"
                    >
                      {copiedId === o._id ? (
                        <CheckCheck className="text-green-600" size={12} />
                      ) : (
                        <Copy
                          size={12}
                          className="hover:cursor-pointer hover:text-blue-500"
                        />
                      )}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-start">
                  Products
                  <span className="text-muted-foreground">
                    {o?.productIds.length}
                  </span>
                </div>
                <div className="flex flex-col items-start gap-0.5">
                  <div className="flex items-center gap-2">
                    Currency:
                    <span className="text-muted-foreground">{o?.currency}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    Total Amount:
                    <span className="text-blue-400"> {o?.total}</span>
                  </div>
                  <div className="flex gap-2 items-center justify-end w-full">
                    {o.status !== 'SUCCESS' && (
                      <button
                        className="cursor-pointer px-1 items-center flex gap-1 rounded-md underline hover:text-blue-500"
                        onClick={async () => {
                          setRecheckId(o._id)
                          await recheck(o._id).finally(() => {
                            setRecheckId('')
                          })
                        }}
                      >
                        {recheckId == o._id && isPending ? (
                          <>
                            <Loader />
                          </>
                        ) : (
                          "Recheck"
                        )}
                      </button>
                    )}
                    <Badge
                      style={{
                        backgroundColor:
                          o?.status == "SUCCESS"
                            ? "#16a34a"
                            : o?.status == "PENDING"
                              ? "#f59e42"
                              : o?.status == "FAILED"
                                ? "#dc2626"
                                : "#a3a3a3",
                        color: "#fff",
                      }}
                    >
                      {o?.status}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="flex flex-col p-2">
                <div className="flex flex-col gap-2">
                  {displayedProducts.map((p) => (
                    <div
                      key={p._id || p.slug}
                      className="flex flex-wrap items-center justify-between gap-4 p-2 md:flex-nowrap"
                    >
                      <div
                        key={p?._id || p.slug}
                        className="flex items-start gap-2"
                      >
                        <img
                          src={p?.images?.[0]}
                          alt={p?.slug || p?.title}
                          className="h-10 min-h-10 w-10 min-w-10 rounded-md border object-cover"
                        />
                        <div>
                          <Link
                            href={`/product/${p?.slug}`}
                            target="_blank"
                            className="line-clamp-2 cursor-pointer text-sm hover:text-blue-500 hover:underline"
                          >
                            {p?.title}
                          </Link>
                          <ReviewModel productId={p?._id || ''} />
                        </div>
                      </div>
                      <Button
                        onClick={() => {
                          if (o._id && p._id) {
                            download(o._id, p._id);
                          }
                        }}
                        disabled={downloadingId === p._id}
                        className="flex w-fit shrink-0 gap-2 rounded-full text-xs"
                        variant="outline"
                        size="sm"
                      >
                        {downloadingId === p._id ? <Loader /> : <Download />}
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
                {products.length > 2 && !showAll && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-muted-foreground mt-3 h-7 w-fit text-xs hover:text-blue-500"
                    onClick={() => handleShowAll(o._id)}
                  >
                    Show all products
                  </Button>
                )}
                {products.length > 2 && showAll && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-muted-foreground mt-3 h-7 w-fit text-xs hover:text-blue-500"
                    onClick={() => handleShowLess(o._id)}
                  >
                    Show less
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderData;
