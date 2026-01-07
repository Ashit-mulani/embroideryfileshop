"use client";

import { cn } from "@/lib/utils";
import { Framer } from "lucide-react";
import Link from "next/link";

const Logo = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "SSN flex items-center gap-1 p-1 text-xl font-semibold",
        className,
      )}
    >
      <Framer size={22} />
      Motion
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
      <Framer size={30} className="text-primary shrink-0" />
      <span className="hidden shrink-0 lg:inline">Motion</span>
    </Link>
  );
};
