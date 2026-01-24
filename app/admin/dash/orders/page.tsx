import Nodata from "@/components/mod/shared/Nodata";
import Orderpage from "./Orderpage";
import { serverFetch } from "@/lib/server-fetch";

export default async function Orders() {
    const data = await serverFetch("/api/admin/order", {
        auth: "admin",
        cache: "no-store",
    });

    if (!data) {
        return (
            <Nodata
                title="Something went wrong, Failed to load Orders, please try later"
                back={false}
            />
        );
    }


    return (
        <Orderpage data={data} />
    )
}