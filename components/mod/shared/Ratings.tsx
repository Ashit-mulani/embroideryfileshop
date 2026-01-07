"use client";

import { cn } from "@/lib/utils";
import { Rating } from "react-simple-star-rating";

const Ratings = ({
  rating,
  size = 12,
  className,
}: {
  rating: number;
  size?: number;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "text-muted-foreground flex items-center gap-1 text-xs",
        className,
      )}
    >
      <span className="text-foreground mt-0.5 font-medium">
        {rating.toFixed(1)}
      </span>
      <Rating
        initialValue={rating | 0}
        readonly
        allowFraction
        size={size}
        SVGstyle={{ display: "inline" }}
      />
    </div>
  );
};

export default Ratings;
