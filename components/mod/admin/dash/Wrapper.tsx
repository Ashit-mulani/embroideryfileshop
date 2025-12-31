import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const Wrapper = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => {
  return (
    <div className={cn("w-full overflow-hidden rounded-lg", className)}>
      {children}
    </div>
  );
};

export default Wrapper;
