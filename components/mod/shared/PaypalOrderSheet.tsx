"use client"

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetClose } from "@/components/ui/sheet";


export function PaypalOrderSheet({
    open,
    onOpenChange,
    paypalOrder,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    paypalOrder: any;
}) {
    if (!paypalOrder) return null;

    const statusColor = (status: string) => {
        switch (status) {
            case "COMPLETED":
            case "SUCCESS":
                return "bg-green-100 text-green-700";
            case "PENDING":
                return "bg-yellow-100 text-yellow-700";
            case "FAILED":
                return "bg-red-100 text-red-700";
            default:
                return "bg-zinc-100 text-zinc-700";
        }
    };

    const Row = ({ label, value }: { label: string; value: any }) => (
        <div className="grid grid-cols-3 gap-2 py-1 text-sm">
            <span className="text-muted-foreground">{label}</span>
            <span className="col-span-2 break-all font-medium">{value}</span>
        </div>
    );

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent side="right" className="w-full overflow-y-auto">
                <SheetHeader className="border-b pb-3">
                    <SheetTitle className="text-lg">PayPal Order</SheetTitle>
                    <SheetDescription>
                        Transaction and payer information
                    </SheetDescription>
                </SheetHeader>
                <div className="flex flex-col gap-1 px-4 h-full">
                    <section className="space-y-2">
                        <Row label="Order ID" value={paypalOrder.orderId} />
                        <Row label="PayPal Order ID" value={paypalOrder.paypalOrderId} />
                        <Row
                            label="Reference ID"
                            value={paypalOrder.purchaseReferenceId}
                        />
                    </section>
                    <section className="mt-6 space-y-2">
                        <Row label="Capture ID" value={paypalOrder.captureId || "-"} />
                        <div className="grid grid-cols-3 items-center gap-2 py-1">
                            <span className="text-muted-foreground text-sm">
                                Capture Status
                            </span>
                            <span
                                className={`col-span-2 w-fit rounded-full px-3 py-1 text-xs font-semibold ${statusColor(
                                    paypalOrder.captureStatus,
                                )}`}
                            >
                                {paypalOrder.captureStatus}
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 py-1">
                            <span className="text-muted-foreground text-sm">
                                {paypalOrder.amount.currency_code}
                            </span>
                            <span className="font-semibold text-base">
                                {paypalOrder.amount.value}
                            </span>
                        </div>
                    </section>
                    <section className="mt-6 space-y-2">
                        <Row label="Name" value={paypalOrder.payer.name} />
                        <Row label="Email" value={paypalOrder.payer.email} />
                        <Row label="Payer ID" value={paypalOrder.payer.payerId} />
                        <Row label="Country" value={paypalOrder.payer.country} />
                    </section>
                    <section className="mt-6 space-y-2">
                        <Row
                            label="Created"
                            value={
                                paypalOrder.createTime
                                    ? new Date(paypalOrder.createTime).toLocaleString()
                                    : "-"
                            }
                        />
                        <Row
                            label="Updated"
                            value={
                                paypalOrder.updateTime
                                    ? new Date(paypalOrder.updateTime).toLocaleString()
                                    : "-"
                            }
                        />
                    </section>
                </div>
                <SheetClose asChild>
                    <Button className="mt-8 w-full">Close</Button>
                </SheetClose>
            </SheetContent>
        </Sheet>
    );
}