"use client";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CategorySlice } from "@/types/slice-type";
import { ChevronDown, ChevronUp } from "lucide-react";

type ChildCategoryProps = {
  chiledCategories: CategorySlice[];
};

export default function ChildCategory({
  chiledCategories,
}: ChildCategoryProps) {
  const INITIAL_VISIBLE = 7;
  const [showAll, setShowAll] = useState(false);
  const categories = chiledCategories || [];
  const visibleCategories = showAll
    ? categories
    : categories.slice(0, INITIAL_VISIBLE);

  if (!categories.length) return null;

  return (
    <>
      {visibleCategories.map((cc) => (
        <Link
          href={`/category/${cc.slug}`}
          key={cc._id || cc.slug}
          className="truncate"
        >
          <Button
            variant="link"
            className="text-secondary-foreground h-4 hover:text-blue-600"
          >
            {cc?.name || cc?.slug}
          </Button>
        </Link>
      ))}
      <div>
        {categories.length > INITIAL_VISIBLE && !showAll && (
          <Button
            size="sm"
            variant="ghost"
            className="text-muted-foreground h-7 hover:text-blue-600"
            onClick={() => setShowAll(true)}
          >
            ...more <ChevronDown />
          </Button>
        )}
        {categories.length > INITIAL_VISIBLE && showAll && (
          <Button
            size="sm"
            variant="ghost"
            className="text-muted-foreground h-7 hover:text-blue-600"
            onClick={() => setShowAll(false)}
          >
            less... <ChevronUp />
          </Button>
        )}
      </div>
    </>
  );
}
