"use client";

import { useEffect, useState } from "react";
import Header from "@/components/mod/admin/dash/Header";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { useSize } from "@/hooks/useSize";
import { ProductSlice } from "@/types/slice-type";
import {
  ArrowDownAZ,
  ArrowDownZA,
  Columns3,
  Grid3x3,
  SquareChartGantt,
} from "lucide-react";
import { FiArrowDownLeft } from "react-icons/fi";
import { IoMdAdd, IoMdDoneAll } from "react-icons/io";
import { MdOutlineArrowOutward } from "react-icons/md";
import { RiFilter2Fill } from "react-icons/ri";
import { useAppDispatch, useAppSelector } from "@/lib/providers/redux-provider";
import { setAdminProducts } from "@/lib/store/slice/admin/product-slice";
import ProductCard from "@/components/mod/admin/dash/products/ProductCard";

const Products = ({ data }: { data: ProductSlice[] | any }) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setAdminProducts(data));
  }, [data]);

  const { adminProducts } = useAppSelector((state) => state.adminProduct);

  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");

  const isBelow500 = useSize(500);

  const getInitialLayout = () => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("products_layout");
      if (saved !== null) return Number(saved);
    }
    return isBelow500 ? 1 : 2;
  };

  const [layout, setLayoutState] = useState(getInitialLayout);

  const setLayout = (val: number) => {
    setLayoutState(val);
    if (typeof window !== "undefined") {
      localStorage.setItem("products_layout", String(val));
    }
  };

  const isFilterActive = !!filter;

  return (
    <div className="flex flex-col gap-2">
      <div className="bg-background sticky top-13 z-10 flex h-28 flex-col justify-between py-2 pb-4">
        <div className="flex w-full items-center justify-between gap-2">
          <Header title="Products" icon={<SquareChartGantt />} />
          <ProductCard forCreate={true}>
            <span>
              <Button size="sm" variant="outline">
                <IoMdAdd /> Product
              </Button>
            </span>
          </ProductCard>
        </div>
        <div className="flex w-full items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center gap-1">
                  <Button
                    variant="outline"
                    className="relative text-xs text-zinc-700 dark:text-zinc-300"
                  >
                    <RiFilter2Fill /> Filter
                    {isFilterActive && (
                      <span className="absolute -top-0.5 -right-0.5 block h-2 w-2 rounded-full bg-red-500" />
                    )}
                  </Button>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="m-1 w-full">
                <DropdownMenuLabel className="text-xs text-neutral-500">
                  Filters
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onSelect={(e) => {
                    setFilter("");
                  }}
                  className={
                    filter === ""
                      ? "bg-primary text-accent-foreground"
                      : undefined
                  }
                >
                  <IoMdDoneAll />
                  All
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="text-xs text-neutral-500">
                    Alphabet
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    onSelect={(e) => {
                      setFilter("A-Z");
                    }}
                    className={
                      filter === "A-Z"
                        ? "bg-primary text-accent-foreground"
                        : undefined
                    }
                  >
                    <ArrowDownAZ />
                    A-Z
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={(e) => {
                      setFilter("Z-A");
                    }}
                    className={
                      filter === "Z-A"
                        ? "bg-primary text-accent-foreground"
                        : undefined
                    }
                  >
                    <ArrowDownZA />
                    Z-A
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="text-xs text-neutral-500">
                    Descount
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    onSelect={(e) => {
                      setFilter("High-Low");
                    }}
                    className={
                      filter === "High-Low"
                        ? "bg-primary text-accent-foreground"
                        : undefined
                    }
                  >
                    <MdOutlineArrowOutward />
                    High-Low
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={(e) => {
                      setFilter("Low-High");
                    }}
                    className={
                      filter === "Low-High"
                        ? "bg-primary text-accent-foreground"
                        : undefined
                    }
                  >
                    <FiArrowDownLeft />
                    Low-High
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            {isFilterActive && (
              <Button
                variant="ghost"
                className="text-xs text-zinc-700 dark:text-zinc-300"
                onClick={() => setFilter("")}
              >
                Clear
              </Button>
            )}
          </div>
          <div className="flex items-center gap-3">
            <Input
              type="text"
              placeholder="search category . . . ."
              className="px-3"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <ButtonGroup>
              <Button
                disabled={isBelow500}
                onClick={() => {
                  if (layout !== 2) {
                    setLayout(2);
                  }
                }}
                variant={layout == 2 ? "default" : "outline"}
                size="icon"
                className="smooth text-sm"
              >
                <Grid3x3 />
              </Button>
              <Button
                onClick={() => {
                  if (layout !== 1) {
                    setLayout(1);
                  }
                }}
                variant={layout == 1 ? "default" : "outline"}
                size="icon"
                className="smooth text-sm"
              >
                <Columns3 className="rotate-90" />
              </Button>
            </ButtonGroup>
          </div>
        </div>
      </div>
      {adminProducts?.map((p) => (
        <ProductCard key={p._id || p.title} product={p}>
          <div className="cursor-pointer border p-2">{p.title}</div>
        </ProductCard>
      ))}
    </div>
  );
};

export default Products;
