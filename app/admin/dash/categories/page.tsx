import { serverFetch } from "@/lib/server-fetch";
import Categories from "./Categories";
import Nodata from "@/components/mod/shared/Nodata";

export const dynamic = "force-dynamic";

export default async function Page() {
  const data = await serverFetch("/api/admin/category", {
    auth: "admin",
    cache: "no-store",
  });

  if (!data) {
    return (
      <Nodata
        title="Something went wrong, Failed to load categories, please try later"
        back={false}
      />
    );
  }

  return <Categories data={data} />;
}
