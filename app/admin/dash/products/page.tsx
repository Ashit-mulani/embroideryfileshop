import { serverFetch } from "@/lib/server-fetch";
import Products from "./Products";

export const dynamic = "force-dynamic";

export default async function Page() {
  const data = await serverFetch("/api/admin/product", {
    auth: "admin",
    cache: "no-store",
  });

  if (!data) {
    return null;
  }

  return <Products data={data} />;
}
