import Nodata from "@/components/mod/shared/Nodata";
import { serverFetch } from "@/lib/server-fetch";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FcClock, FcHighPriority, FcOk } from "react-icons/fc";
import { Info, Package, SquareChartGantt, UsersRound } from "lucide-react";
import { ReactElement } from "react";
import { BiSolidCategory } from "react-icons/bi";

type DashCardType = {
  label: string;
  key: keyof DashData;
  color: {
    bg: string;
    text: string;
  }
  icon: ReactElement
  path: string
};

type Order = {
  _id: string;
  userId: string;
  subtotal: number;
  discount?: number;
  total: number;
  currency: string;
  status?: string;
  createdAt?: string | Date;
};

type DashData = {
  totalProduct: number;
  totalCategory: number;
  totalUser: number;
  totalOrder: number;
  latestOrders: Order[];
};

const statusColor = (status?: string) => {
  switch (status) {
    case "SUCCESS":
      return (
        <Badge className="text-muted-foreground inline-flex items-center" variant="secondary">
          <FcOk className="mr-1" /> Success
        </Badge>
      );
    case "FAILED":
      return (
        <Badge className="text-muted-foreground inline-flex items-center" variant="destructive">
          <FcHighPriority className="mr-1" /> Failed
        </Badge>
      );
    case "PENDING":
      return (
        <Badge className="text-muted-foreground inline-flex items-center" variant="secondary">
          <FcClock className="mr-1" /> Pending
        </Badge>
      );
    default:
      return (
        <Badge className="text-muted-foreground inline-flex items-center" variant="secondary">
          <Info className="mr-1" size={16} /> {status?.toLocaleLowerCase() || "unknown"}
        </Badge>
      );
  }
};

const DASH_CARDS: DashCardType[] = [
  {
    label: "Total Products",
    key: "totalProduct",
    color: {
      bg: "bg-blue-200",
      text: "text-blue-800"
    },
    icon: <SquareChartGantt size={20} />,
    path: "/admin/dash/products"
  },
  {
    label: "Total Categories",
    key: "totalCategory",
    color: {
      bg: "bg-green-200",
      text: "text-green-800"
    },
    icon: <BiSolidCategory size={20} />,
    path: "/admin/dash/categories"
  },
  {
    label: "Total Users",
    key: "totalUser",
    color: {
      bg: "bg-orange-200",
      text: "text-orange-800"
    },
    icon: <Package size={20} />,
    path: "/admin/dash/users"
  },
  {
    label: "Total Orders",
    key: "totalOrder",
    color: {
      bg: "bg-purple-200",
      text: "text-purple-800"
    },
    icon: <UsersRound size={20} />,
    path: "/admin/dash/orders"
  },
];

export default async function Dash() {
  let data: DashData | null = null;

  try {
    data = await serverFetch("/api/admin/dash", {
      auth: "admin",
      cache: "no-store",
    });
  } catch {
    data = null;
  }

  if (!data) {
    return (
      <Nodata
        title="Something went wrong, Failed to load Dashboard, please try later"
        back={false}
      />
    );
  }

  const { latestOrders } = data;

  function getCardValue(key: keyof DashData, value: DashData[keyof DashData]) {
    if (typeof value === "number") return value;
    if (typeof value === "string") return value;
    if (Array.isArray(value)) return value.length;
    return "-";
  }

  return (
    <div className="flex flex-col gap-6 mt-5">
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {DASH_CARDS.map((item) => (
          <Link key={item.key} href={item.path}>
            <Card
              className={`${item?.color?.bg} border border-muted-foreground shadow-xs hover:shadow-md transition-all duration-200`}
            >
              <CardHeader className="pb-2 ">
                <CardTitle className="text-sm font-medium flex items-center gap-2 truncate">
                  <i className="shrink-0"> {item.icon}</i>
                  {item.label}
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-2">
                <div
                  className={`bg-zinc-500/10 ${item?.color?.text} inline-flex items-center rounded-lg px-4 py-2 text-3xl font-bold`}
                >
                  {getCardValue(item.key, data[item.key])}
                </div>
              </CardContent>
            </Card></Link>
        ))}
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight">
            Latest Orders
          </h2>
          <Link href="/admin/dash/orders">
            <Button variant="outline" className="rounded-full px-4" size="sm">
              View all
            </Button>
          </Link>
        </div>
        {Array.isArray(latestOrders) && latestOrders.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40">
                <TableHead className="px-4 text-xs font-semibold">#</TableHead>
                <TableHead className="text-xs font-semibold">Order ID</TableHead>
                <TableHead className="text-xs font-semibold">User ID</TableHead>
                <TableHead className="text-xs font-semibold">Subtotal</TableHead>
                <TableHead className="text-xs font-semibold">Discount</TableHead>
                <TableHead className="text-xs font-semibold">Total</TableHead>
                <TableHead className="text-xs font-semibold">Currency</TableHead>
                <TableHead className="text-xs font-semibold">Status</TableHead>
                <TableHead className="text-xs font-semibold">Created</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {latestOrders.map((order, idx) => (
                <TableRow
                  key={order._id || idx}
                  className="text-[13px] even:bg-muted/20 hover:bg-accent/50 transition-colors"
                >
                  <TableCell className="px-4">{idx + 1}</TableCell>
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
                  <TableCell>
                    {statusColor(order.status)}
                  </TableCell>
                  <TableCell>
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleDateString()
                      : "-"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="rounded-lg border border-dashed p-10 text-center text-muted-foreground">
            No orders found.
          </div>
        )}
      </div>
    </div>
  );
}

