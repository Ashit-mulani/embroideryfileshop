import Nodata from "@/components/mod/shared/Nodata";
import { serverFetch } from "@/lib/server-fetch";
import { CartDataRes } from "@/types/route-type";
import WishlistPage from "./WishListPage";

export const dynamic = "force-dynamic";

export default async function WishList() {
  const wishList: CartDataRes = await serverFetch("/api/wishlist", {
    auth: "user",
    cache: "no-store",
  });

  if (!wishList) {
    return (
      <Nodata title="Something went wrong, Failed to load your wish list, please try later" />
    );
  }

  if (!Array.isArray(wishList.productIds) || wishList.productIds.length <= 0) {
    return <Nodata title="Your Wish list is empty !" />;
  }

  return (
    <>
      <WishlistPage products={wishList?.productIds} />
    </>
  );
}
