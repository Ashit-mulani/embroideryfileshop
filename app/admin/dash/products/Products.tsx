"use client";

import React, { useEffect, useMemo, useState, ChangeEvent, useCallback, memo, useRef } from "react";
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
  Download,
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import { adminGetProductFile } from "@/api/admin-product-api";
import { handleDownload } from "@/utils/handleDownload";
import { Loader } from "@/components/other/Loader";
import { FcOk, FcCancel } from "react-icons/fc";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";
import { useDebouncedCallback } from "@/hooks/use-debounced";

interface ProductPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  pageSize: number;
  onPageSizeChange: (size: number) => void;
  pageSizeOptions?: number[];
}

const ProductPagination: React.FC<ProductPaginationProps> = memo(({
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
          onValueChange={(val) => onPageSizeChange(Number(val))}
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
});

ProductPagination.displayName = "ProductPagination";

const ProductTableRow = memo(({
  p,
  idx,
  currentPage,
  pageSize,
  downloadingId,
  onDownload
}: {
  p: ProductSlice;
  idx: number;
  currentPage: number;
  pageSize: number;
  downloadingId: string | null;
  onDownload: (id: string) => void;
}) => {
  const handleDownloadClick = useCallback(() => {
    if (p._id) onDownload(p._id);
  }, [p._id, onDownload]);

  const calculatedPrice = useMemo(() => {
    if (typeof p.price === "number" && typeof p.discount === "number") {
      return `$${Math.round(p.price - (p.price * p.discount) / 100)}`;
    }
    return "—";
  }, [p.price, p.discount]);

  return (
    <ProductCard product={p}>
      <TableRow className="text-[13px] cursor-pointer">
        <TableCell className="w-0 p-5">
          {(currentPage - 1) * pageSize + idx + 1}
        </TableCell>
        <TableCell className="w-36">
          <div className="relative flex items-center -space-x-2">
            {p?.images?.slice(0, 5)?.map((i: string) => (
              <Tooltip key={i}>
                <TooltipTrigger>
                  <Avatar className="size-7">
                    <AvatarImage src={i} />
                    <AvatarFallback>
                      {i?.slice(0, 1).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </TooltipTrigger>
                <TooltipContent>
                  <img
                    loading="lazy"
                    className="h-full max-h-40 w-full"
                    src={i}
                    alt={i?.slice(0, 10)}
                  />
                </TooltipContent>
              </Tooltip>
            ))}
            {Array.isArray(p?.images) && p.images.length > 5 && (
              <div className="bg-muted flex size-8 shrink-0 items-center justify-center rounded-full">
                +{p.images.length - 5}
              </div>
            )}
          </div>
        </TableCell>
        <TableCell className="w-full max-w-40 truncate">
          {p?.title}
        </TableCell>
        <TableCell className="truncate">
          <div className="flex items-center gap-1">
            <Avatar className="size-6">
              <AvatarImage src={p?.categoryId?.image} />
              <AvatarFallback>
                {p?.categoryId?.name?.slice(0, 1).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span>{p?.categoryId?.name}</span>
          </div>
        </TableCell>
        <TableCell className="w-14">
          <div className="flex flex-col">
            <span className="font-medium">{calculatedPrice}</span>
            <div className="flex gap-1 text-[10px] text-zinc-500">
              <span className="text-blue-500 font-medium">${p.price}</span>
              <span>({p.discount}% off)</span>
            </div>
          </div>
        </TableCell>
        <TableCell className="w-4">
          {p?.isActive ? <FcOk size={16} /> : <FcCancel size={17} />}
        </TableCell>
        <TableCell className="w-4">
          <Button
            type="button"
            onClick={handleDownloadClick}
            size="icon-sm"
            variant="secondary"
            className="opacity no-loader"
            disabled={downloadingId === p._id}
          >
            {downloadingId === p._id ? <Loader /> : <Download />}
          </Button>
        </TableCell>
      </TableRow>
    </ProductCard >
  );
}, (prevProps, nextProps) => {
  return (
    prevProps.p._id === nextProps.p._id &&
    prevProps.p.images === nextProps.p.images &&
    prevProps.downloadingId === nextProps.downloadingId &&
    prevProps.currentPage === nextProps.currentPage &&
    prevProps.pageSize === nextProps.pageSize
  );
});

ProductTableRow.displayName = "ProductTableRow";

const ProductGridCard = memo(({ p }: { p: ProductSlice }) => {
  return (
    <ProductCard product={p}>
      <Card className="hover:bg-secondary cursor-pointer">
        <CardHeader>
          <CardTitle className="line-clamp-2 text-xs">
            {p?.title}
          </CardTitle>
          <CardDescription className="line-clamp-3 text-[10px]">
            {p?.description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Carousel>
            <CarouselContent>
              {p?.images?.map((i) => (
                <CarouselItem
                  key={i}
                  className="flex h-full w-full items-center justify-center"
                >
                  <CardContent>
                    <img
                      className="h-full max-h-40 w-full object-cover hover:object-contain"
                      src={i}
                      alt={i.slice(0, 10)}
                    />
                  </CardContent>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="ml-10" />
            <CarouselNext className="mr-10" />
          </Carousel>
        </CardContent>
      </Card>
    </ProductCard>
  );
});

ProductGridCard.displayName = "ProductGridCard";

const SkeletonTableRows = ({ rows = 10 }: { rows?: number }) => (
  <>
    {Array.from({ length: rows }).map((_, idx) => (
      <TableRow key={idx} className="text-[13px] cursor-pointer">
        <TableCell className="w-0 p-5"><Skeleton className="h-4 w-6" /></TableCell>
        <TableCell className="w-36">
          <div className="relative flex items-center -space-x-2">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="size-7 rounded-full" />
            ))}
          </div>
        </TableCell>
        <TableCell className="w-full max-w-40 truncate">
          <Skeleton className="h-4 w-28" />
        </TableCell>
        <TableCell className="truncate">
          <div className="flex items-center gap-1">
            <Skeleton className="size-6 rounded-full" />
            <Skeleton className="h-4 w-16" />
          </div>
        </TableCell>
        <TableCell className="w-14">
          <div className="flex flex-col gap-1">
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-2 w-16" />
          </div>
        </TableCell>
        <TableCell className="w-4">
          <Skeleton className="size-5 rounded-full" />
        </TableCell>
        <TableCell className="w-4">
          <Skeleton className="h-6 w-6 rounded-full" />
        </TableCell>
      </TableRow>
    ))}
  </>
);

const SkeletonGrid = ({ items = 10 }: { items?: number }) => (
  <>
    {Array.from({ length: items }).map((_, idx) => (
      <Card key={idx} className="hover:bg-secondary cursor-pointer flex flex-col h-full">
        <CardHeader>
          <Skeleton className="h-4 w-32 mb-2" />
          <Skeleton className="h-3 w-24 mb-1" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-32 w-full rounded mb-4" />
          <div className="flex gap-2">
            {[...Array(2)].map((_, imgIdx) => (
              <Skeleton key={imgIdx} className="h-6 w-8 rounded" />
            ))}
          </div>
        </CardContent>
      </Card>
    ))}
  </>
);

interface ProductsProps {
  data: ProductSlice[];
}

const Products: React.FC<ProductsProps> = ({ data }) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (data) {
      dispatch(setAdminProducts(data));
    }
  }, []);

  const { adminProducts } = useAppSelector((state) => state.adminProduct);

  const [filter, setFilter] = useState<string>("");

  const [search, setSearch] = useState<string>("");

  const isBelow500 = useSize(500);

  const getInitialLayout = useCallback((): number => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("products_layout");
      if (saved !== null) return Number(saved);
    }
    return isBelow500 ? 1 : 2;
  }, [isBelow500]);

  const [layout, setLayoutState] = useState<number>(getInitialLayout);

  const setLayout = useCallback((val: number): void => {
    setLayoutState(val);
    if (typeof window !== "undefined") {
      localStorage.setItem("products_layout", String(val));
    }
  }, []);

  const [currentPage, setCurrentPage] = useState<number>(1);

  const [pageSize, setPageSize] = useState<number>(10);

  const [debouncedSearch, setDebouncedSearch] = useState<string>("");

  const [isPaging, setIsPaging] = useState(false);

  const debouncedSetSearch = useDebouncedCallback((value: string) => {
    setDebouncedSearch(value);
  }, 300);

  useEffect(() => {
    debouncedSetSearch(search);
  }, [search, debouncedSetSearch]);

  const filteredProducts = useMemo<ProductSlice[]>(() => {
    if (!adminProducts) return [];

    let filtered: ProductSlice[] = [...adminProducts];

    if (debouncedSearch.trim() !== "") {
      const s = debouncedSearch.trim().toLowerCase();
      filtered = [...filtered].filter((p) => {
        const title = (p.title || "").toLowerCase();
        const cat = (p.categoryId?.name || "").toLowerCase();
        const slug = (p.slug || "").toLowerCase();
        const keywords = Array.isArray(p.keywords)
          ? p.keywords.map((k) => String(k).toLowerCase()).join(" ")
          : "";

        let matches =
          title.includes(s) ||
          cat.includes(s) ||
          keywords.includes(s) ||
          slug.includes(s);

        const searchNumber = parseFloat(s.replace(/[^0-9.]/g, ""));
        if (!isNaN(searchNumber)) {
          const price = typeof p.price === "number" ? p.price : parseFloat(p.price ?? "");
          const discount = typeof p.discount === "number" ? p.discount : parseFloat(p.discount ?? "");
          const isPriceNear = !isNaN(price) && Math.abs(price - searchNumber) <= 50;
          const isDiscountMatch = !isNaN(discount) && discount === searchNumber;
          matches = matches || isPriceNear || isDiscountMatch;
        } else {
          const priceStr = p.price !== undefined && p.price !== null ? String(p.price).toLowerCase() : "";
          const discountStr = p.discount !== undefined && p.discount !== null ? String(p.discount).toLowerCase() : "";
          matches = matches || priceStr.includes(s) || discountStr.startsWith(s);
        }

        return matches;
      });
    }

    if (filter === "active") {
      filtered = [...filtered].filter((p) => p.isActive === true);
    } else if (filter === "inactive") {
      filtered = [...filtered].filter((p) => p.isActive === false);
    }

    // FILTER BY TITLE AZ/ZA
    if (filter === "A-Z") {
      filtered = [...filtered].sort((a, b) =>
        (a.title || "").localeCompare(b.title || ""),
      );
    } else if (filter === "Z-A") {
      filtered = [...filtered].sort((a, b) =>
        (b.title || "").localeCompare(a.title || ""),
      );
    }

    if (filter === "price-High-Low") {
      filtered = [...filtered].sort(
        (a, b) => ((b.price as number) ?? 0) - ((a.price as number) ?? 0),
      );
    } else if (filter === "price-Low-High") {
      filtered = [...filtered].sort(
        (a, b) => ((a.price as number) ?? 0) - ((b.price as number) ?? 0),
      );
    }

    if (filter === "rating-high-low") {
      filtered = [...filtered].sort(
        (a, b) =>
          ((b.averageRating as number) ?? 0) -
          ((a.averageRating as number) ?? 0),
      );
    } else if (filter === "rating-low-high") {
      filtered = [...filtered].sort(
        (a, b) =>
          ((a.averageRating as number) ?? 0) -
          ((b.averageRating as number) ?? 0),
      );
    }

    if (filter === "discount-High-Low") {
      filtered = [...filtered].sort(
        (a, b) => ((b.discount as number) ?? 0) - ((a.discount as number) ?? 0),
      );
    } else if (filter === "discount-Low-High") {
      filtered = [...filtered].sort(
        (a, b) => ((a.discount as number) ?? 0) - ((b.discount as number) ?? 0),
      );
    }


    return [...filtered];
  }, [adminProducts, filter, debouncedSearch]);

  const totalProducts: number = filteredProducts.length;
  const totalPages: number = Math.ceil(totalProducts / pageSize);

  useEffect(() => {
    setCurrentPage(1);
  }, [filter, search]);

  const paginatedProducts = useMemo(() => {
    if (!filteredProducts.length) return [];
    const start = (currentPage - 1) * pageSize;
    return filteredProducts.slice(start, start + pageSize);
  }, [filteredProducts, currentPage, pageSize]);

  const isFilterActive: boolean = !!filter;

  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const download = useCallback(async (productId: string): Promise<void> => {
    setDownloadingId(productId);
    try {
      const data = await adminGetProductFile(productId);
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
  }, []);

  const handleSearchChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  }, []);

  const handleFilterChange = useCallback((newFilter: string) => {
    setFilter(newFilter);
  }, []);

  const handleClearFilter = useCallback(() => {
    setFilter("");
  }, []);

  const lastLayoutRef = useRef<number>(layout);



  const handlePageChange = useCallback((page: number) => {
    setIsPaging(true);
    requestAnimationFrame(() => {
      setCurrentPage(page);
      setIsPaging(false);
    });
  }, []);

  const handlePageSizeChange = useCallback((size: number) => {
    setPageSize(size);
    setCurrentPage(1);
  }, []);

  const handleLayoutChange = useCallback((newLayout: number) => {
    if (layout !== newLayout) {
      lastLayoutRef.current = newLayout;
      setIsPaging(true);
      setTimeout(() => {
        setLayout(newLayout);
        setIsPaging(false);
      }, 120);
    }
  }, [layout, setLayout]);

  const effectiveLayout = isPaging ? lastLayoutRef.current : layout;

  return (
    <div className="flex flex-col gap-2">
      <div className="bg-background sticky top-13 z-10 flex h-28 flex-col justify-between py-2 pb-4">
        <div className="flex w-full items-center justify-between gap-2">
          <Header title="Products" icon={<SquareChartGantt />} />
          <ProductCard forCreate={true}>
            <span>
              <Button size="sm">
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
                    type="button"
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
                  onSelect={() => handleFilterChange("")}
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
                  <DropdownMenuLabel className="flex items-center justify-between text-xs text-neutral-500">
                    Active
                    <Switch
                      checked={filter === "active"}
                      onCheckedChange={(checked: boolean) => {
                        handleFilterChange(checked ? "active" : "inactive");
                      }}
                    />
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="text-xs text-neutral-500">
                    Title
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    onSelect={() => handleFilterChange("A-Z")}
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
                    onSelect={() => handleFilterChange("Z-A")}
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
                    Price
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    onSelect={() => handleFilterChange("price-High-Low")}
                    className={
                      filter === "price-High-Low"
                        ? "bg-secondary text-accent-foreground"
                        : undefined
                    }
                  >
                    <MdOutlineArrowOutward />
                    High-Low
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={() => handleFilterChange("price-Low-High")}
                    className={
                      filter === "price-Low-High"
                        ? "bg-secondary text-accent-foreground"
                        : undefined
                    }
                  >
                    <FiArrowDownLeft />
                    Low-High
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="text-xs text-neutral-500">
                    Rating
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    onSelect={() => handleFilterChange("rating-high-low")}
                    className={
                      filter === "rating-high-low"
                        ? "bg-secondary text-accent-foreground"
                        : undefined
                    }
                  >
                    <MdOutlineArrowOutward />
                    High-low
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={() => handleFilterChange("rating-low-high")}
                    className={
                      filter === "rating-low-high"
                        ? "bg-secondary text-accent-foreground"
                        : undefined
                    }
                  >
                    <FiArrowDownLeft />
                    Low-high
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="text-xs text-neutral-500">
                    Discount
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    onSelect={() => handleFilterChange("discount-High-Low")}
                    className={
                      filter === "discount-High-Low"
                        ? "bg-secondary text-accent-foreground"
                        : undefined
                    }
                  >
                    <MdOutlineArrowOutward />
                    High-Low
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={() => handleFilterChange("discount-Low-High")}
                    className={
                      filter === "discount-Low-High"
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
                type="button"
                variant="ghost"
                className="text-xs text-zinc-700 dark:text-zinc-300"
                onClick={handleClearFilter}
              >
                Clear
              </Button>
            )}
          </div>
          <div className="flex items-center gap-3">
            <Input
              type="text"
              placeholder="search with title/price/disc....."
              className="px-3"
              value={search}
              onChange={handleSearchChange}
            />
            <ButtonGroup>
              <Button
                type="button"
                disabled={isBelow500}
                onClick={() => handleLayoutChange(2)}
                variant={layout === 2 ? "default" : "outline"}
                size="icon"
                className="smooth text-sm"
              >
                <Grid3x3 />
              </Button>
              <Button
                type="button"
                onClick={() => handleLayoutChange(1)}
                variant={layout === 1 ? "default" : "outline"}
                size="icon"
                className="smooth text-sm"
              >
                <Columns3 className="rotate-90" />
              </Button>
            </ButtonGroup>
          </div>
        </div>
      </div>
      {isPaging ? (
        effectiveLayout === 1 ? (
          <div className="custom-scroll w-full overflow-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary">
                  <TableHead className="px-4 text-xs text-zinc-500">#</TableHead>
                  <TableHead className="text-xs text-zinc-500">Images</TableHead>
                  <TableHead className="text-xs text-zinc-500">Title</TableHead>
                  <TableHead className="text-xs text-zinc-500">
                    Category
                  </TableHead>
                  <TableHead className="text-xs text-zinc-500">Price</TableHead>
                  <TableHead className="text-xs text-zinc-500">Active</TableHead>
                  <TableHead className="text-xs text-zinc-500">File</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <SkeletonTableRows rows={pageSize} />
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 px-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <SkeletonGrid />
          </div>
        )
      ) : layout === 1 ? (
        <div className="custom-scroll w-full overflow-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-secondary">
                <TableHead className="px-4 text-xs text-zinc-500">#</TableHead>
                <TableHead className="text-xs text-zinc-500">Images</TableHead>
                <TableHead className="text-xs text-zinc-500">Title</TableHead>
                <TableHead className="text-xs text-zinc-500">
                  Category
                </TableHead>
                <TableHead className="text-xs text-zinc-500">Price</TableHead>
                <TableHead className="text-xs text-zinc-500">Active</TableHead>
                <TableHead className="text-xs text-zinc-500">File</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[...paginatedProducts]?.map((p: ProductSlice, idx: number) => (
                <ProductTableRow
                  key={p._id || p?.title}
                  p={p}
                  idx={idx}
                  currentPage={currentPage}
                  pageSize={pageSize}
                  downloadingId={downloadingId}
                  onDownload={download}
                />
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 px-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {paginatedProducts?.map((p: ProductSlice) => (
            <ProductGridCard key={p._id || p.title} p={p} />
          ))}
        </div>
      )}
      <ProductPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        pageSize={pageSize}
        onPageSizeChange={handlePageSizeChange}
      />
    </div>
  );
};

export default Products;