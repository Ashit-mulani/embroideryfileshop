import { LayoutDataRes } from "@/types/route-type";
import LayoutPage from "./LayoutPage";
import { serverFetch } from "@/lib/server-fetch";
import Nodata from "@/components/mod/shared/Nodata";

export const dynamic = "force-dynamic";

export default async function Page() {
  const { data }: { data: LayoutDataRes } = await serverFetch("/api/layout", {
    auth: "guest",
    cache: "no-store",
  });

  if (!data) {
    return (
      <Nodata
        title="Something went wrong, Failed to load homepage layout, please try later"
        back={false}
      />
    );
  }

  return <LayoutPage data={data} />;
}
