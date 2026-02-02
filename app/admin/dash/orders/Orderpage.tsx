"use client";

import { useEffect, useMemo, useState, } from "react";
import { useAppDispatch, useAppSelector } from '@/lib/providers/redux-provider';
import { setAdminOrders } from '@/lib/store/slice/admin/order-slice';
import { OrderSlice } from '@/types/slice-type';
import Header from '@/components/mod/admin/dash/Header';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { FcOk, FcClock, FcHighPriority } from "react-icons/fc";
import { Info, Package, RotateCcw, } from "lucide-react";
import { toast } from "sonner";
import { PaypalOrderSheet } from "@/components/mod/shared/PaypalOrderSheet";
import { Loader } from "@/components/other/Loader";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useAdminRecheckOrderStatus } from "@/lib/tanstack/admin-order-tanstack";

interface OrderPaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    pageSize: number;
    onPageSizeChange: (size: number) => void;
    pageSizeOptions?: number[];
}

const OrderPagination: React.FC<OrderPaginationProps> = ({
    currentPage,
    totalPages,
    onPageChange,
    pageSize,
    onPageSizeChange,
    pageSizeOptions = [5, 10, 20, 50, 100],
}) => {
    return (
        <div className="flex w-full flex-wrap items-start justify-between gap-3 py-3">
            <div className="flex items-center gap-2">
                <span className="text-xs text-zinc-600 dark:text-zinc-400">
                    Rows per page:
                </span>
                <Select
                    value={pageSize.toString()}
                    onValueChange={val => onPageSizeChange(Number(val))}
                >
                    <SelectTrigger className="text-xs">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {pageSizeOptions.map((opt) => (
                            <SelectItem value={opt.toString()} key={opt}>
                                {opt}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="flex items-center gap-3">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                >
                    Previous
                </Button>
                <span className="text-xs">
                    Page <b>{currentPage}</b> of <b>{totalPages}</b>
                </span>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages || totalPages === 0}
                >
                    Next
                </Button>
            </div>
        </div>
    );
};

const statusColor = (status?: string) => {
    switch (status) {
        case "SUCCESS":
            return <Badge className="text-muted-foreground" variant="secondary"><FcOk className="mr-1" />Success</Badge>;
        case "FAILED":
            return <Badge className="text-muted-foreground" variant="destructive"><FcHighPriority className="mr-1" /> Failed</Badge>;
        case "PENDING":
            return <Badge className="text-muted-foreground" variant="secondary"><FcClock className="mr-1" /> Pending</Badge>;
        default:
            return <Badge className="text-muted-foreground" variant="secondary"><Info /> {status?.toLocaleLowerCase() || "Unknown"}</Badge>;
    }
};

const Orderpage = ({ data }: { data: OrderSlice[] }) => {
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(setAdminOrders(data));
    }, [data, dispatch]);

    const { orders } = useAppSelector(state => state.adminOrders);

    const [search, setSearch] = useState<string>("");
    const [statusFilter, setStatusFilter] = useState<string>("all");
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [pageSize, setPageSize] = useState<number>(10);


    const [recheckId, setRecheckId] = useState('')

    const { mutateAsync, isPending, isError, error } = useAdminRecheckOrderStatus();

    const [paypalSheetOpen, setPaypalSheetOpen] = useState(false);

    const [paypalOrderData, setPaypalOrderData] = useState<any>(null);

    const filteredOrders = useMemo<OrderSlice[]>(() => {
        if (!orders) return [];
        let filtered = [...orders];

        if (statusFilter !== "all") {
            filtered = filtered.filter(o => o.status === statusFilter);
        }

        if (search.trim() !== "") {
            const s = search.trim().toLowerCase();
            filtered = filtered.filter((o) => {
                return (
                    o._id?.toLowerCase().includes(s) ||
                    o.userId?.toLowerCase().includes(s) ||
                    o.currency?.toLowerCase().includes(s)
                );
            });
        }

        return filtered;
    }, [orders, statusFilter, search]);

    const totalOrders = filteredOrders.length;
    const totalPages = Math.ceil(totalOrders / pageSize);

    useEffect(() => {
        setCurrentPage(1);
    }, [statusFilter, search]);

    const paginatedOrders = useMemo<OrderSlice[]>(() => {
        const start = (currentPage - 1) * pageSize;
        const end = start + pageSize;
        return filteredOrders.slice(start, end);
    }, [filteredOrders, currentPage, pageSize]);


    const recheck = async (orderId: string) => {
        try {
            const data = await mutateAsync(orderId);
            const paypalOrderData = data?.paypalOrder;
            if (paypalOrderData) {
                setPaypalOrderData(paypalOrderData);
                setPaypalSheetOpen(true);
            }
        } catch (err: any) {
            isError ? toast.error(error?.message || "Failed to recheck order status") : toast.error('Failed to recheck order status')
        }
    };

    return (
        <div className="flex flex-col gap-2">
            <PaypalOrderSheet
                open={paypalSheetOpen}
                onOpenChange={setPaypalSheetOpen}
                paypalOrder={paypalOrderData}
            />
            <div className="bg-background sticky top-13 z-10 flex flex-col justify-between py-2 pb-4">
                <div className="flex w-full items-center justify-between gap-2">
                    <Header title="Orders" icon={<Package />} />
                    <div className="flex items-center gap-2">
                        <Select
                            value={statusFilter}
                            onValueChange={val => setStatusFilter(val)}
                        >
                            <SelectTrigger className="w-[125px] text-xs">
                                <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All</SelectItem>
                                <SelectItem value="SUCCESS">Success</SelectItem>
                                <SelectItem value="FAILED">Failed</SelectItem>
                                <SelectItem value="PENDING">Pending</SelectItem>
                            </SelectContent>
                        </Select>
                        <Input
                            type="text"
                            className="text-sm"
                            placeholder="Search order id/user/currency..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>
            <div className="custom-scroll w-full overflow-auto">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-secondary">
                            <TableHead className="px-4 text-xs text-zinc-500">#</TableHead>
                            <TableHead className="text-xs text-zinc-500">OrderID</TableHead>
                            <TableHead className="text-xs text-zinc-500">UserID</TableHead>
                            <TableHead className="text-xs text-zinc-500">Subtotal</TableHead>
                            <TableHead className="text-xs text-zinc-500">Discount</TableHead>
                            <TableHead className="text-xs text-zinc-500">Total</TableHead>
                            <TableHead className="text-xs text-zinc-500">Currency</TableHead>
                            <TableHead className="text-xs text-zinc-500">Status</TableHead>
                            <TableHead className="text-xs text-zinc-500">Created</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {paginatedOrders?.map((order, idx) => (
                            <TableRow key={order._id || idx} className="text-[13px]">
                                <TableCell className="px-4">{(currentPage - 1) * pageSize + idx + 1}</TableCell>
                                <TableCell className="max-w-44 text-muted-foreground truncate">{order._id}</TableCell>
                                <TableCell className="max-w-44 text-muted-foreground truncate">{order.userId}</TableCell>
                                <TableCell>
                                    {typeof order.subtotal === "number" ? `${order.subtotal}-${order.currency.toLocaleLowerCase()}` : "-"}
                                </TableCell>
                                <TableCell className="text-red-500">
                                    {typeof order.discount === "number" ? `${order.discount}%` : "—"}
                                </TableCell>
                                <TableCell className="text-green-500">
                                    {typeof order.total === "number" ? `${order.total}-${order.currency.toLocaleLowerCase()}` : "-"}
                                </TableCell>
                                <TableCell>{order.currency}</TableCell>
                                <TableCell className="flex gap-1 items-center">
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <button
                                                className="cursor-pointer px-1 items-center flex gap-1 text-muted-foreground rounded-md underline hover:text-blue-500"
                                                onClick={async () => {
                                                    setRecheckId(order._id)
                                                    await recheck(order._id).finally(() => {
                                                        setRecheckId('')
                                                    })
                                                }}
                                            >
                                                {recheckId == order._id && isPending ? (
                                                    <>
                                                        <Loader />
                                                    </>
                                                ) : (
                                                    <RotateCcw size={16} />
                                                )}
                                            </button>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            Recheck payment status
                                        </TooltipContent>
                                    </Tooltip>
                                    {statusColor(order.status)}
                                </TableCell>
                                <TableCell>
                                    {order.createdAt
                                        ? new Date(order.createdAt).toLocaleDateString()
                                        : "-"}
                                </TableCell>
                            </TableRow>
                        ))}
                        {paginatedOrders.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={9} className="text-center text-zinc-500 text-sm">
                                    No orders found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
                <OrderPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={(page: number) => setCurrentPage(page)}
                    pageSize={pageSize}
                    onPageSizeChange={(size: number) => setPageSize(size)}
                />
            </div>
        </div>
    );
};

export default Orderpage;