import { serverFetch } from "@/lib/server-fetch";
import Products from "./Products";
import Nodata from "@/components/mod/shared/Nodata";

export const dynamic = "force-dynamic";

export default async function Page() {
  const data = await serverFetch("/api/admin/product", {
    auth: "admin",
    cache: "no-store",
  });

  if (!data) {
    return (
      <Nodata
        title="Something went wrong, Failed to load Products, please try later"
        back={false}
      />
    );
  }

  return <Products data={data} />;
}
