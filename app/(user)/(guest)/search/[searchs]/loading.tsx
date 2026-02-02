import { Skeleton } from "@/components/ui/skeleton";

export default function loading() {

    const count = 10

    return (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 pt-4">
            {Array.from({ length: count }).map((_, i) => (
                <ProductCardSkeleton key={i} />
            ))}
        </div>
    )
}


const ProductCardSkeleton = () => {
    return (
        <div className="border-muted bg-background flex w-full max-w-62 flex-col justify-between overflow-hidden rounded-lg border">
            {/* Image */}
            <div>
                <div className="bg-muted relative aspect-[4/5] overflow-hidden">
                    {/* Wishlist icon placeholder */}
                    <Skeleton className="absolute right-2 top-2 h-7 w-7 rounded-full" />

                    {/* Image skeleton */}
                    <Skeleton className="h-full w-full" />
                </div>

                {/* Title + Rating */}
                <div className="flex flex-col gap-2 p-2">
                    {/* Title (2 lines) */}
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-4/5" />

                    {/* Rating */}
                    <Skeleton className="mt-1 h-3 w-24" />
                </div>
            </div>

            {/* Price + Cart */}
            <div className="flex items-center justify-between gap-2 p-2">
                {/* Price */}
                <Skeleton className="h-5 w-20" />

                {/* Add to cart button */}
                <Skeleton className="h-8 w-8 rounded-md" />
            </div>
        </div>
    );
};

