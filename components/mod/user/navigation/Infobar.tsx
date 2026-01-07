"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAppSelector } from "@/lib/providers/redux-provider";
import { useLayoutCategories } from "@/lib/tanstack/layout-tanstack";
import { CategorySlice } from "@/types/slice-type";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { HiOutlineMenuAlt2 } from "react-icons/hi";

const Infobar = () => {
  const { categories } = useAppSelector((state) => state.layout);

  useLayoutCategories();

  return (
    <div className="scrollbar-hide flex h-12 items-center justify-between gap-6 overflow-x-auto px-2">
      {categories?.slice(0, 7).map((c: CategorySlice) => (
        <Link
          href={`/category/${c.slug}`}
          key={c?._id || c?.slug}
          className="shrink-0"
        >
          <Button
            variant="ghost"
            className="flex items-center gap-2 rounded-full px-3"
          >
            <Avatar className="size-5">
              <AvatarImage src={c?.image} />
              <AvatarFallback>
                {c?.name?.slice(0, 1).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span>{c.name}</span>
          </Button>
        </Link>
      ))}
      {categories?.length > 7 && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="secondary"
              className="bg-custom-color/20 text-custom-color flex shrink-0 items-center gap-2 rounded-full px-4"
            >
              <HiOutlineMenuAlt2 />
              <span>More</span>
              <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-full min-w-52" align="end">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-muted-foreground text-xs">
                More Categories
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {categories.slice(7).map((c: CategorySlice) => (
                <Link
                  href={`/category/${c.slug}`}
                  key={c?._id || c?.slug}
                  className="shrink-0"
                >
                  <DropdownMenuItem asChild>
                    <div className="flex items-center gap-2">
                      <Avatar className="size-6">
                        <AvatarImage src={c?.image} />
                        <AvatarFallback>
                          {c?.name?.slice(0, 1).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span>{c.name}</span>
                    </div>
                  </DropdownMenuItem>
                </Link>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
};

export default Infobar;
