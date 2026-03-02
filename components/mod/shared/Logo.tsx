"use client";

import { cn } from "@/lib/utils";
import { name, shortName } from "@/utils/const";
import Link from "next/link";

const Logo = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "SSN flex items-center gap-1 p-1 text-xl font-semibold",
        className,
      )}
    >
      <img src="/logo-bg.png" alt=" Embroidery File Shop Esp" className="size-12 shrink-0 " />
      {name}
    </div>
  );
};

export default Logo;

export const ManiLogo = () => {
  return (
    <Link
      href="/"
      className="SSN flex items-center gap-1 text-2xl font-semibold text-neutral-800"
    >
      <img src="/logo.png" alt="Embroidery File Shop Esp" className="size-12 shrink-0" />
      <span className="hidden shrink-0 xl:inline">{name}</span>
      <span className="hidden shrink-0 md:inline xl:hidden">{shortName}</span>
    </Link>
  );
};
