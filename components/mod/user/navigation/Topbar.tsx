"use client";

import { PlaceholdersAndVanishInput } from "@/components/ui/placeholders-and-vanish-input";
import { ManiLogo } from "@/components/mod/shared/Logo";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/lib/providers/redux-provider";
import { Heart, ShoppingBag, User2 } from "lucide-react";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuItemGroup,
  MenuItemGroupTitle,
  MenuSvg,
  MenuTriggerButton,
  useSize,
} from "@ajx2/menu";
import Link from "next/link";
import { useGetMeSafe } from "@/lib/tanstack/auth-tanstack";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const Topbar = () => {
  const [mounted, setMounted] = useState(false);

  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const { user } = useAppSelector((state) => state.user);

  const { items } = useAppSelector((state) => state.cart);

  const { items: wishItems } = useAppSelector((state) => state.wishList);

  const safeItems = Array.isArray(items) ? items : [];

  const safeWishItems = Array.isArray(wishItems) ? wishItems : [];

  const placeholders = [
    "Search designs for printing on clothes and more...",
    "Discover t-shirt and apparel print files",
    "Find unique patterns for fabric printing",
    "Browse templates for custom printed gifts",
    "Explore digital files for your next craft or print project",
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => { };

  const onSubmit = (e: any) => {
    if (typeof e.preventDefault === "function") {
      e.preventDefault();
    }
    const form = e.target as HTMLFormElement;
    const input = form?.querySelector?.(
      'input[type="text"]',
    ) as HTMLInputElement | null;
    const value = input?.value?.trim();
    if (value) {
      router.push(`/search/${encodeURIComponent(value)}`);
    }
  };

  const { isLoading } = useGetMeSafe();

  const getDisabledStyle = isLoading
    ? "pointer-events-none opacity-50 select-none"
    : "";

  const isMobile = useSize(550);

  return (
    <div className="flex w-full items-center justify-between gap-4 p-1.5">
      <ManiLogo />
      <PlaceholdersAndVanishInput
        placeholders={placeholders}
        onChange={handleChange}
        onSubmit={onSubmit}
      />
      {isMobile && mounted ? (
        <Menu>
          <MenuTriggerButton>
            <MenuSvg
              size={30}
              className={`text-muted-foreground cursor-pointer ${isLoading ? "pointer-events-none opacity-50" : ""}`}
            />
          </MenuTriggerButton>
          <MenuContent className="z-100 mt-14.5">
            <MenuItemGroup className="text-muted-foreground">
              <MenuItemGroupTitle title="Account" />
              <MenuItem
                className={`hover:text-secondary-foreground smooth group ${getDisabledStyle}`}
              >
                {user ? (
                  <Link
                    href={"/user/profile"}
                    className={`flex shrink-0 items-center gap-2 p-2 ${getDisabledStyle}`}
                  >
                    <span className="inline-flex">
                      <Button
                        variant="outline"
                        size="icon"
                        className="rounded-full"
                        tabIndex={-1}
                        asChild
                        disabled={isLoading}
                      >
                        <Avatar>
                          <AvatarImage src={user?.profilePhoto} />
                          <AvatarFallback> <User2 /></AvatarFallback>
                        </Avatar>
                      </Button>
                    </span>
                    <div className="flex flex-col -space-y-0.5 text-start text-sm font-medium">
                      <span className="text-muted-foreground text-xs">
                        hello
                      </span>
                      <span className="text-secondary-foreground w-20 text-xs">
                        {user?.name || "Welcome"}
                      </span>
                    </div>
                  </Link>
                ) : (
                  <Link
                    href="/auth"
                    tabIndex={isLoading ? -1 : 0}
                    aria-disabled={isLoading ? "true" : undefined}
                    onClick={isLoading ? (e) => e.preventDefault() : undefined}
                  >
                    <span
                      className={`hover:border-accent hover:bg-primary/20 smooth text-secondary-foreground border-input bg-background focus-visible:ring-ring inline-flex h-9 items-center justify-center rounded-full border px-4 text-sm font-medium transition-colors focus-visible:ring-1 focus-visible:outline-none ${isLoading
                        ? "pointer-events-none opacity-50 select-none"
                        : ""
                        }`}
                      style={{ cursor: isLoading ? "not-allowed" : "pointer" }}
                    >
                      Login/Sing Up
                    </span>
                  </Link>
                )}
              </MenuItem>
            </MenuItemGroup>
            <MenuItemGroup className="mt-5">
              <MenuItemGroupTitle title="Menu" />
              <MenuItem className={`group ml-4 ${getDisabledStyle}`}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      href="/user/wishlist"
                      className={`flex items-center gap-2 text-sm ${getDisabledStyle}`}
                      tabIndex={isLoading ? -1 : 0}
                    >
                      <Heart
                        size={18}
                        className="smooth group-hover:text-red-500"
                      />
                      WishList
                      <Badge className="ring-background rounded-full bg-red-500 px-1 text-[10px] font-bold text-white shadow ring-2">
                        {safeWishItems.length > 99
                          ? "99+"
                          : safeWishItems.length}
                      </Badge>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>Your wishlist</TooltipContent>
                </Tooltip>
              </MenuItem>
              <MenuItem className={`group ml-4 ${getDisabledStyle}`}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      href="/user/cart"
                      className={`flex items-center gap-2 text-sm ${getDisabledStyle}`}
                      tabIndex={isLoading ? -1 : 0}
                      aria-disabled={isLoading ? "true" : undefined}
                      onClick={
                        isLoading ? (e) => e.preventDefault() : undefined
                      }
                    >
                      <ShoppingBag
                        size={16}
                        className="smooth group-hover:text-teal-500"
                      />
                      Cart
                      <Badge className="ring-background bg-primary text-accent-foreground rounded-full px-1 text-[10px] font-bold shadow ring-2">
                        {safeItems.length > 99 ? "99+" : safeItems.length}
                      </Badge>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>Your cart</TooltipContent>
                </Tooltip>
              </MenuItem>
            </MenuItemGroup>
          </MenuContent>
        </Menu>
      ) : (
        <div className="text-muted-foreground flex items-center gap-2">
          <Link
            href="/user/wishlist"
            className={getDisabledStyle}
            tabIndex={isLoading ? -1 : 0}
            aria-disabled={isLoading ? "true" : undefined}
            onClick={isLoading ? (e) => e.preventDefault() : undefined}
          >
            <Button
              variant="outline"
              size="icon"
              className="relative rounded-full"
              disabled={isLoading}
            >
              <Heart />
              {user && safeWishItems?.length > 0 && (
                <Badge className="ring-background absolute -top-1 -right-1 z-10 rounded-full bg-red-500 px-1 text-[10px] font-bold text-white shadow ring-2">
                  {safeWishItems.length > 99 ? "99+" : safeWishItems.length}
                </Badge>
              )}
            </Button>
          </Link>
          <Link
            href="/user/cart"
            className={getDisabledStyle}
            tabIndex={isLoading ? -1 : 0}
            aria-disabled={isLoading ? "true" : undefined}
            onClick={isLoading ? (e) => e.preventDefault() : undefined}
          >
            <Button
              variant="outline"
              size="icon"
              className="relative rounded-full"
              disabled={isLoading}
            >
              <ShoppingBag />
              {user && safeItems?.length > 0 && (
                <Badge className="ring-background bg-primary text-accent-foreground absolute -top-1 -right-1 z-10 rounded-full px-1 text-[10px] font-bold shadow ring-2">
                  {safeItems.length > 99 ? "99+" : safeItems.length}
                </Badge>
              )}
            </Button>
          </Link>
          <Link
            href="/user/profile"
            className={`flex shrink-0 items-center gap-2 ${isLoading ? "pointer-events-none opacity-50 select-none" : "cursor-pointer"}`}
            tabIndex={isLoading ? -1 : 0}
            aria-disabled={isLoading ? "true" : undefined}
            onClick={isLoading ? (e) => e.preventDefault() : undefined}
          >
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              disabled={isLoading}
            >
              <Avatar>
                <AvatarImage src={user?.profilePhoto} />
                <AvatarFallback> <User2 /></AvatarFallback>
              </Avatar>
            </Button>
            <div className="flex flex-col -space-y-0.5 text-sm font-medium">
              <span className="text-muted-foreground text-xs">hello</span>
              {user ? (
                <span className="text-secondary-foreground w-16 text-xs truncate">
                  {user?.name || "Welcome"}
                </span>
              ) : (
                <span className="text-secondary-foreground w-20 text-xs">
                  Login/SingUp
                </span>
              )}
            </div>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Topbar;
