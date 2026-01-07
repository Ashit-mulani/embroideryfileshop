"use client";

import { Button } from "@/components/ui/button";
import { Slider } from "./Slider";
import { useDebouncedCallback } from "@/hooks/use-debounced";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import { MdOutlineArrowOutward } from "react-icons/md";
import { FiArrowDownLeft } from "react-icons/fi";
import { usePathname, useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";

const DISCOUNT_BUCKETS = [10, 25, 35, 50, 60, 70];

const Filters = ({
  price,
  discount,
  showTitle = true,
  onDiscountChange,
}: {
  price?: { maxPrice: number; minPrice: number };
  discount?: { max: number };
  showTitle?: boolean;
  onDiscountChange?: () => void;
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const priceFilter = useDebouncedCallback((max: number, min: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("minPrice", String(min));
    params.set("maxPrice", String(max));
    router.push(pathname + "?" + params.toString());
  }, 500);

  function applyDiscountFilter(minDiscount: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("minDiscount");
    params.set("minDiscount", String(minDiscount));
    router.push(pathname + "?" + params.toString());
  }

  const availableBuckets =
    typeof discount?.max === "number"
      ? DISCOUNT_BUCKETS.filter((d) => d <= discount.max)
      : [];

  return (
    <div className="flex flex-col gap-2">
      {showTitle && <h4 className="truncate text-sm font-bold">Filter</h4>}
      <div className="ml-4 flex flex-col gap-3">
        <Slider
          lable="Price"
          minPrice={price?.minPrice}
          maxPrice={price?.maxPrice}
          maxValue={price?.maxPrice || 0}
          minValue={price?.minPrice || 0}
          onValueChange={(e) => priceFilter(e.max, e.min)}
        />
        <div className="flex flex-col gap-1">
          <h4 className="text-sm">Discount</h4>
          <div className="flex flex-col items-start">
            {availableBuckets.map((d) => (
              <Button
                key={d}
                onClick={() => {
                  applyDiscountFilter(d);

                  if (onDiscountChange) {
                    onDiscountChange();
                  }
                }}
                className="text-secondary-foreground h-6 hover:text-green-600"
                variant="link"
              >
                {d}% Off or more
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filters;

export const Short = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const sortOptions = [
    {
      key: "price",
      value: "-1",
      label: "Price: High to Low",
    },
    {
      key: "price",
      value: "1",
      label: "Price: Low to High",
    },
    {
      key: "discount",
      value: "-1",
      label: "Discount: High to Low",
    },
    {
      key: "discount",
      value: "1",
      label: "Discount: Low to High",
    },
    {
      key: "averageRating",
      value: "-1",
      label: "Rating: High to Low",
    },
    {
      key: "averageRating",
      value: "1",
      label: "Rating: Low to High",
    },
    {
      key: "createdAt",
      value: "-1",
      label: "Newest Arrived",
    },
  ];

  const selectedSortLabel = useMemo(() => {
    if (!searchParams) return "Sort by";
    for (const opt of sortOptions) {
      const q = searchParams.get(opt.key);
      if (q === opt.value) return opt.label;
    }
    return "Sort by : Most relevant";
  }, [searchParams]);

  return (
    <div className="w-[180px]">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="max-h-7 w-full min-w-[120px] justify-between rounded-full pl-3 text-[13px]"
          >
            {selectedSortLabel} <ChevronDown />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-full min-w-[185px]">
          <DropdownMenuItem
            onSelect={() => {
              router.push(pathname);
            }}
          >
            Most relevant
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-xs font-medium">
            Sort by Price
          </DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuItem
              onSelect={() => {
                const params = new URLSearchParams(window.location.search);
                params.set("price", "-1");
                ["discount", "createdAt", "averageRating"].forEach((key) =>
                  params.delete(key),
                );
                router.push(`?${params.toString()}`);
              }}
            >
              High to Low <MdOutlineArrowOutward />
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => {
                const params = new URLSearchParams(window.location.search);
                params.set("price", "1");
                ["discount", "createdAt", "averageRating"].forEach((key) =>
                  params.delete(key),
                );
                router.push(`?${params.toString()}`);
              }}
            >
              Low to High <FiArrowDownLeft />
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-xs font-medium">
            Sort by Discount
          </DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuItem
              onSelect={() => {
                const params = new URLSearchParams(window.location.search);
                params.set("discount", "-1");
                ["price", "createdAt", "averageRating"].forEach((key) =>
                  params.delete(key),
                );
                router.push(`?${params.toString()}`);
              }}
            >
              High to Low <MdOutlineArrowOutward />
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => {
                const params = new URLSearchParams(window.location.search);
                params.set("discount", "1");
                ["price", "createdAt", "averageRating"].forEach((key) =>
                  params.delete(key),
                );
                router.push(`?${params.toString()}`);
              }}
            >
              Low to High <FiArrowDownLeft />
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-xs font-medium">
            Sort by Rating
          </DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuItem
              onSelect={() => {
                const params = new URLSearchParams(window.location.search);
                params.set("averageRating", "-1");
                ["discount", "price", "createdAt"].forEach((key) =>
                  params.delete(key),
                );
                router.push(`?${params.toString()}`);
              }}
            >
              High to Low <MdOutlineArrowOutward />
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => {
                const params = new URLSearchParams(window.location.search);
                params.set("averageRating", "1");
                ["discount", "price", "createdAt"].forEach((key) =>
                  params.delete(key),
                );
                router.push(`?${params.toString()}`);
              }}
            >
              Low to High <FiArrowDownLeft />
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-xs font-medium">
            Other
          </DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuItem
              onSelect={() => {
                const params = new URLSearchParams(window.location.search);
                params.set("createdAt", "-1");
                ["discount", "price", "averageRating"].forEach((key) =>
                  params.delete(key),
                );
                router.push(`?${params.toString()}`);
              }}
            >
              Newest Arrived
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
