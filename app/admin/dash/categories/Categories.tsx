"use client";

import { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/providers/redux-provider";
import { CategorySlice } from "@/types/slice-type";
import { setAdminCategories } from "@/lib/store/slice/admin/category-slice";
import { BiSolidCategory } from "react-icons/bi";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { RiFilter2Fill } from "react-icons/ri";
import { IoMdDoneAll } from "react-icons/io";
import { ButtonGroup } from "@/components/ui/button-group";
import { useSize } from "@/hooks/useSize";
import {
  ArrowDownAZ,
  ArrowDownZA,
  Columns3,
  Grid3x3,
  Table as T,
} from "lucide-react";
import Header from "@/components/mod/admin/dash/Header";
import { IoMdAdd } from "react-icons/io";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import CategoryCard from "@/components/mod/admin/dash/categories/CategoryCard";
import { Input } from "@/components/ui/input";
import { TbSortAscendingNumbers } from "react-icons/tb";
import { TbSortDescendingNumbers } from "react-icons/tb";
import { MdOutlineArrowOutward } from "react-icons/md";
import { FiArrowDownLeft } from "react-icons/fi";
import Nodata from "@/components/mod/shared/Nodata";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { FcCancel, FcOk } from "react-icons/fc";

export default function Categories({ data }: { data: CategorySlice[] | any }) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (data) {
      dispatch(setAdminCategories(data));
    }
  }, [data]);

  const { categories } = useAppSelector((state) => state.adminCategory);

  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");

  const isBelow500 = useSize(500);

  const getInitialLayout = () => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("categories_layout");
      if (saved !== null) return Number(saved);
    }
    return isBelow500 ? 2 : 1;
  };

  const [layout, setLayoutState] = useState(getInitialLayout);

  const setLayout = (val: number) => {
    setLayoutState(val);
    if (typeof window !== "undefined") {
      localStorage.setItem("categories_layout", String(val));
    }
  };

  const filteredCategories = useMemo(() => {
    if (!categories) return [];

    let filtered = [...categories];

    if (search?.trim().length > 0) {
      const term = search.trim().toLowerCase();
      filtered = filtered.filter((cat) =>
        (cat?.name || "").toLowerCase().includes(term),
      );
    }

    switch (filter) {
      case "A-Z":
        filtered.sort((a, b) => (a?.name || "").localeCompare(b?.name || ""));
        break;
      case "Z-A":
        filtered.sort((a, b) => (b?.name || "").localeCompare(a?.name || ""));
        break;
      case "ascending":
        filtered.sort(
          (a, b) =>
            new Date(a?.createdAt || 0).getTime() -
            new Date(b?.createdAt || 0).getTime(),
        );
        break;
      case "descending":
        filtered.sort(
          (a, b) =>
            new Date(b?.createdAt || 0).getTime() -
            new Date(a?.createdAt || 0).getTime(),
        );
        break;
      case "High-Low":
        filtered.sort((a, b) => (b?.discount || 0) - (a?.discount || 0));
        break;
      case "Low-High":
        filtered.sort((a, b) => (a?.discount || 0) - (b?.discount || 0));
        break;
      default:
        break;
    }

    return filtered;
  }, [categories, filter, search]);

  const isFilterActive = !!filter;


  function CategoriesTable({ data }: { data: CategorySlice[] }) {
    return (
      <Table className="w-full min-w-full text-left">
        <TableHeader>
          <TableRow className="border-b bg-muted text-xs capitalize ">
            <TableHead className="p-2 font-medium text-muted-foreground">Image</TableHead>
            <TableHead className="p-2 font-medium text-muted-foreground">Name</TableHead>
            <TableHead className="p-2 font-medium text-muted-foreground">Parent</TableHead>
            <TableHead className="p-2 font-medium text-muted-foreground">Sort Order</TableHead>
            <TableHead className="p-2 font-medium text-muted-foreground">Active</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((c) => (
            <CategoryCard
              key={c?._id || c?.slug}
              category={c}
              categories={categories}
            >
              <TableRow className="border-b transition-colors hover:bg-accent cursor-pointer">
                <TableCell className="p-2">
                  <Avatar className="rounded bg-transparent">
                    <AvatarImage className="object-cover h-8 w-8" src={c?.image} />
                    <AvatarFallback className="rounded bg-transparent">
                      <BiSolidCategory />
                    </AvatarFallback>
                  </Avatar>
                </TableCell>
                <TableCell className="p-2 font-medium text-sm">
                  {c?.name || "Untitled"}
                </TableCell>
                <TableCell className="p-2 text-xs">
                  {c?.parentCategoryId?.name || "-"}
                </TableCell>
                <TableCell className="p-2 text-xs">{c?.sortOrder ?? "-"}</TableCell>
                <TableCell className="p-2 text-xs">
                  {c?.isActive
                    ? <FcOk />
                    : <FcCancel />
                  }
                </TableCell>
              </TableRow>
            </CategoryCard>
          ))}
        </TableBody>
      </Table>
    );
  }

  // Card/grid view for layouts 2 and 3
  function CategoriesGrid({
    data,
    layout,
    isBelow500,
  }: {
    data: CategorySlice[];
    layout: number;
    isBelow500: boolean;
  }) {
    let gridCols;
    if (isBelow500) {
      gridCols = "grid-cols-2";
    } else if (layout === 2) {
      gridCols = "grid-cols-2";
    } else {
      gridCols = "grid-cols-3";
    }

    return (
      <div className={`grid ${gridCols} gap-3 overflow-hidden`}>
        {data.map((c) => (
          <CategoryCard
            key={c?._id || c?.slug}
            category={c}
            categories={categories}
          >
            <div className="smooth bg-secondary hover:bg-muted flex cursor-pointer items-center justify-between rounded-xl border p-3">
              <div className="line-clamp-1 flex items-center gap-2 truncate">
                <Avatar className="rounded bg-transparent">
                  <AvatarImage className="object-cover" src={c?.image} />
                  <AvatarFallback className="rounded bg-transparent">
                    <BiSolidCategory />
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">
                  {c?.name || "untitled category"}
                </span>
              </div>
            </div>
          </CategoryCard>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="bg-background sticky top-13 z-10 flex h-28 flex-col justify-between py-2 pb-4">
        <div className="flex w-full items-center justify-between gap-2">
          <Header title="Categories" icon={<BiSolidCategory />} />
          <CategoryCard forCreate={true} categories={categories}>
            <Button size="sm">
              <IoMdAdd /> Category
            </Button>
          </CategoryCard>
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
                  onSelect={() => setFilter("")}
                  className={
                    filter === ""
                      ? "bg-secondary text-accent-foreground"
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
                    onSelect={() => setFilter("A-Z")}
                    className={
                      filter === "A-Z"
                        ? "bg-secondary text-accent-foreground"
                        : undefined
                    }
                  >
                    <ArrowDownAZ />
                    A-Z
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={() => setFilter("Z-A")}
                    className={
                      filter === "Z-A"
                        ? "bg-secondary text-accent-foreground"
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
                    Ascending order
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    onSelect={() => setFilter("ascending")}
                    className={
                      filter === "ascending"
                        ? "bg-secondary text-accent-foreground"
                        : undefined
                    }
                  >
                    <TbSortAscendingNumbers />
                    Ascending
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={() => setFilter("descending")}
                    className={
                      filter === "descending"
                        ? "bg-secondary text-accent-foreground"
                        : undefined
                    }
                  >
                    <TbSortDescendingNumbers />
                    Descending
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="text-xs text-neutral-500">
                    Discount
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    onSelect={() => setFilter("High-Low")}
                    className={
                      filter === "High-Low"
                        ? "bg-secondary text-accent-foreground"
                        : undefined
                    }
                  >
                    <MdOutlineArrowOutward />
                    High-Low
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={() => setFilter("Low-High")}
                    className={
                      filter === "Low-High"
                        ? "bg-secondary text-accent-foreground"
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
                  if (layout !== 3) {
                    setLayout(3);
                  }
                }}
                variant={layout == 3 ? "default" : "outline"}
                size="icon"
                className="smooth text-sm"
              >
                <Grid3x3 />
              </Button>
              <Button
                onClick={() => {
                  if (layout !== 2) {
                    setLayout(2);
                  }
                }}
                variant={layout == 2 ? "default" : "outline"}
                size="icon"
                className="smooth text-sm"
              >
                <T />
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
      {filteredCategories && filteredCategories.length > 0 ? (
        <div className="w-full flex-1 pb-2">
          {layout === 1 ? (
            <CategoriesTable data={filteredCategories} />
          ) : (
            <CategoriesGrid data={filteredCategories} layout={layout} isBelow500={isBelow500} />
          )}
        </div>
      ) : (
        <Nodata title="No category found.">
          <CategoryCard forCreate={true} categories={categories}>
            <Button className="mt-4">
              <IoMdAdd /> Category
            </Button>
          </CategoryCard>
        </Nodata>
      )}
    </div>
  );
}
