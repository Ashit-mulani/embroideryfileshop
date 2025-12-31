import { serverFetch } from "@/lib/server-fetch";
import Categories from "./Categories";

export default async function Page() {
  const data = await serverFetch("/api/admin/category", {
    auth: "admin",
    cache: "no-store",
  });

  if (!data) {
    return null;
  }

  return <Categories data={data} />;
}
