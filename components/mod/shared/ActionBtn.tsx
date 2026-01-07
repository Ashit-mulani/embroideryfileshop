import { Button } from "@/components/ui/button";
import { Button as Btn } from "@/components/ui/moving-border";
import { ProductSlice } from "@/types/slice-type";
import { HeartPlus, ShoppingBag } from "lucide-react";

export const AddtoWishList = ({ product }: { product: ProductSlice }) => {
  return (
    <Button
      onClick={(e) => e.preventDefault()}
      size="icon-sm"
      className="no-loader absolute top-1 right-1 z-10 rounded-full"
      variant="secondary"
    >
      <span className="rounded-full p-1 transition-colors duration-150 hover:bg-[#ef4444] hover:text-white active:bg-[#ef4444] active:text-white">
        <HeartPlus className="h-4 w-4" />
      </span>
    </Button>
  );
};

export const AddToCart = ({ product }: { product: ProductSlice }) => {
  return (
    <Button
      onClick={(e) => (e.preventDefault(), e.stopPropagation())}
      size="icon-sm"
      className="no-loader rounded-full hover:scale-105 active:scale-105"
    >
      <ShoppingBag />
    </Button>
  );
};

export const AddtoWishListTwo = ({ product }: { product: ProductSlice }) => {
  return (
    <button className="no-loader bg-custom-color flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-sm text-white hover:scale-103 active:scale-97">
      <ShoppingBag size={16} /> Add To Cart
    </button>
  );
};

export const BuyNow = ({ product }: { product: ProductSlice }) => {
  return (
    <Btn className="no-loader bg-primary text-accent-foreground shrink-0 cursor-pointer border-none px-8 py-2.5 hover:scale-103 active:scale-97">
      Buy Now
    </Btn>
  );
};
