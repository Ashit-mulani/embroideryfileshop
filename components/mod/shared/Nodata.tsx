"use client";

import React, { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface NodataProps {
  title: string;
  children?: ReactNode;
  back?: boolean;
}

const Nodata: React.FC<NodataProps> = ({ title, children, back = true }) => {
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center">
      <img
        src="/no-data.svg"
        alt="No data"
        className="mb-4 h-60 w-60 opacity-70"
      />
      <p className="text-muted-foreground text-sm font-medium italic">
        {title}
      </p>
      {back && (
        <Button
          variant="outline"
          onClick={() => router.push("/")}
          className="mt-5 rounded-full px-4"
        >
          <ArrowLeft /> Go Home
        </Button>
      )}
      {children}
    </div>
  );
};

export default Nodata;
