import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ProductSlice } from "@/types/slice-type";

const Price = ({
  product,
  className,
  firstText = "text-[16px]",
  secondText = "text-[11px]",
}: {
  product: ProductSlice;
  className?: string;
  firstText?: string;
  secondText?: string;
}) => {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-2", className)}>
      <span className={cn("text-foreground font-semibold", firstText)}>
        $
        {typeof product.price === "number" &&
          typeof product.discount === "number"
          ? Math.round(product.price - (product.price * product.discount) / 100)
          : "—"}
      </span>
      {product.discount && product?.discount > 0 ? <span
        className={cn(
          "text-muted-foreground text-[11px] line-through",
          secondText,
        )}
      >
        ${product?.price}
      </span>
        :
        null
      }
      {product.discount && product?.discount > 0 ? (
        <Badge className="bg-custom-color text-white">
          {product.discount}% off
        </Badge>
      ) : null}
    </div>
  );
};

export default Price;
