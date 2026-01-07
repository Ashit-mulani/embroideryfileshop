"use client";

import { CategoryProductDataRes } from "@/types/route-type";
import ChildCategory from "./ChildCategory";
import Filters from "./Filters";
import { useSize } from "@/hooks/useSize";
import { RiFilter2Fill } from "react-icons/ri";
import { HiSortAscending } from "react-icons/hi";
import { useState, useEffect, useCallback } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { MdOutlineArrowOutward } from "react-icons/md";
import { FiArrowDownLeft } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import type { ReactElement } from "react";
import { BadgePercent, Logs, Star } from "lucide-react";
import { RiPriceTag3Fill } from "react-icons/ri";

const SORT_DESCRIPTION = "Sort the product according your preference.";
const FILTER_DESCRIPTION = "Filter product according your preference.";

function removeParamKeys(params: URLSearchParams, keys: string[]) {
  keys.forEach((k) => params.delete(k));
}

function applySortParams({
  key,
  value,
  othersToRemove = [],
  pathname,
  router,
  searchParams,
}: {
  key: string;
  value: string;
  othersToRemove: string[];
  pathname: string;
  router: ReturnType<typeof useRouter>;
  searchParams: URLSearchParams;
}) {
  const params = new URLSearchParams(searchParams.toString());
  params.set(key, value);
  removeParamKeys(params, othersToRemove);
  router.push(`${pathname}?${params.toString()}`);
  window.scrollTo(0, 0);
}

const sortOptions = [
  {
    subtitle: "Sort by Price",
    icon: <RiPriceTag3Fill size={16} />,
  },
  {
    name: "High to Low",
    key: "price",
    val: "-1",
    icon: <MdOutlineArrowOutward />,
    remove: ["discount", "createdAt", "averageRating"],
  },
  {
    name: "Low to High",
    key: "price",
    val: "1",
    icon: <FiArrowDownLeft />,
    remove: ["discount", "createdAt", "averageRating"],
  },
  {
    divider: true,
  },
  {
    subtitle: "Sort by Discount",
    icon: <BadgePercent size={16} />,
  },
  {
    name: "High to Low",
    key: "discount",
    val: "-1",
    icon: <MdOutlineArrowOutward />,
    remove: ["price", "createdAt", "averageRating"],
  },
  {
    name: "Low to High",
    key: "discount",
    val: "1",
    icon: <FiArrowDownLeft />,
    remove: ["price", "createdAt", "averageRating"],
  },
  // Rating
  {
    divider: true,
  },
  {
    subtitle: "Sort by Rating",
    icon: <Star size={16} />,
  },
  {
    name: "High to Low",
    key: "averageRating",
    val: "-1",
    icon: <MdOutlineArrowOutward />,
    remove: ["discount", "price", "createdAt"],
  },
  {
    name: "Low to High",
    key: "averageRating",
    val: "1",
    icon: <FiArrowDownLeft />,
    remove: ["discount", "price", "createdAt"],
  },
  {
    divider: true,
  },
  {
    subtitle: "Other",
    icon: <Logs size={16} />,
  },
  {
    name: "Newest Arrived",
    key: "createdAt",
    val: "-1",
    icon: null,
    remove: ["discount", "price", "averageRating"],
  },
];

const CategoryProductSidebar = ({ data }: { data: CategoryProductDataRes }) => {
  const isMobile = useSize(700);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function resetAllParams() {
    router.push(pathname);
  }

  const [openFilter, setOpenFilter] = useState(false);
  const [openSort, setOpenSort] = useState(false);

  useEffect(() => {
    if (openFilter || openSort) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [openFilter, openSort]);

  const handleDiscountChange = useCallback(() => {
    setOpenFilter(false);
  }, []);

  type SortOption = {
    name: string;
    key: string;
    val: string;
    icon: ReactElement | null;
    remove: string[];
    divider?: undefined;
    subtitle?: undefined;
  };

  const isSortOption = (
    option: (typeof sortOptions)[number],
  ): option is SortOption => {
    return (
      typeof option === "object" &&
      "name" in option &&
      typeof option.key === "string" &&
      typeof option.val === "string" &&
      Array.isArray(option.remove)
    );
  };

  const handleSortClick = useCallback(
    (option: SortOption) => {
      setOpenSort(false);
      applySortParams({
        key: option.key,
        value: option.val,
        othersToRemove: option.remove,
        pathname,
        router,
        searchParams,
      });
    },
    [pathname, router, searchParams],
  );

  return !isMobile ? (
    <div className="border-muted h-full w-60 border-r py-2">
      <div className="flex flex-col items-start justify-start gap-4 font-medium">
        <div className="flex flex-col gap-1">
          <h1 className="truncate text-sm font-bold">{data?.category?.name}</h1>
          <div className="ml-2 flex flex-col">
            <ChildCategory chiledCategories={data?.chiledCategories} />
          </div>
        </div>
        {data?.products && data.products.length > 0 && (
          <Filters price={data?.price} discount={data?.discount} />
        )}
      </div>
    </div>
  ) : (
    <>
      <MobileSortFilterBar
        onSort={() => setOpenSort(true)}
        onFilter={() => setOpenFilter(true)}
      />
      <Sheet open={openFilter} onOpenChange={setOpenFilter}>
        <SheetContent
          showCloseButton={false}
          side="bottom"
          className="max-h-[80vh] overflow-y-auto rounded-t-xl pb-10"
        >
          <SheetHeader className="bg-background sticky top-0 z-10">
            <div className="flex items-center justify-between">
              <SheetTitle className="font-bold">Filters</SheetTitle>
              <Button
                variant="link"
                size="sm"
                onClick={() => (setOpenFilter(false), resetAllParams())}
                className="h-auto p-0 text-red-400 hover:text-red-500"
              >
                Clear
              </Button>
            </div>
            <SheetDescription>{FILTER_DESCRIPTION}</SheetDescription>
          </SheetHeader>
          <div className="flex flex-col items-start justify-start gap-4 px-4 font-medium">
            <div className="flex flex-col gap-1">
              <h1 className="truncate text-sm font-bold">
                Category - {data?.category?.name}
              </h1>
              <div className="ml-2 flex flex-col">
                <ChildCategory chiledCategories={data?.chiledCategories} />
              </div>
            </div>
            {data?.products && data.products.length > 0 && (
              <Filters
                showTitle={false}
                price={data?.price}
                discount={data?.discount}
                onDiscountChange={handleDiscountChange}
              />
            )}
          </div>
        </SheetContent>
      </Sheet>
      <Sheet open={openSort} onOpenChange={setOpenSort}>
        <SheetContent
          showCloseButton={false}
          side="bottom"
          className="max-h-[80vh] overflow-y-auto rounded-t-xl pb-10"
        >
          <SheetHeader className="bg-background sticky top-0 z-10 pb-1.5">
            <div className="flex items-center justify-between py-2">
              <SheetTitle className="font-bold">Sort Products</SheetTitle>
              <Button
                variant="link"
                size="sm"
                onClick={() => (setOpenSort(false), resetAllParams())}
                className="h-auto p-0 text-red-400 hover:text-red-500"
              >
                Clear
              </Button>
            </div>
            <SheetDescription className="pb-1 text-xs">
              {SORT_DESCRIPTION}
            </SheetDescription>
          </SheetHeader>
          <div className="divide-muted/60 mt-2 flex flex-col gap-2 px-3">
            {sortOptions.map((option, idx) => {
              if (option.divider) {
                return (
                  <hr className="border-muted/40 my-2" key={"divider_" + idx} />
                );
              }
              if (option.subtitle) {
                return (
                  <span
                    className={`text-muted-foreground mb-2 flex items-center gap-2 text-xs font-medium ${option.subtitle === "Sort by Price" ? "mt-1" : ""}`}
                    key={"subtitle_" + idx}
                  >
                    {option.icon && <span>{option.icon}</span>}
                    {option.subtitle}
                  </span>
                );
              }
              if (isSortOption(option)) {
                return (
                  <Button
                    key={option.key + option.val}
                    variant="ghost"
                    className="flex w-full items-center justify-start gap-2"
                    onClick={() => handleSortClick(option)}
                  >
                    {option.name} {option.icon}
                  </Button>
                );
              }
              return null;
            })}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default CategoryProductSidebar;

export function MobileSortFilterBar({
  onFilter,
  onSort,
}: {
  onFilter: () => void;
  onSort: () => void;
}) {
  return (
    <div className="bg-background fixed right-0 bottom-0 left-0 z-20 flex border-t">
      <button
        onClick={onSort}
        className="hover:bg-accent flex w-1/2 cursor-pointer items-center justify-center gap-2 py-3 text-base font-semibold transition active:scale-97"
        aria-label="Sort products"
      >
        <HiSortAscending size={20} />
        <span className="tracking-wide">Sort</span>
      </button>

      <div className="bg-muted w-px" />

      <button
        onClick={onFilter}
        className="hover:bg-accent flex w-1/2 cursor-pointer items-center justify-center gap-2 py-3 text-base font-semibold transition active:scale-97"
        aria-label="Filter products"
      >
        <RiFilter2Fill size={20} />
        <span className="tracking-wide">Filter</span>
      </button>
    </div>
  );
}
