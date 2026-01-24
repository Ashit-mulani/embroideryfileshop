import { serverFetch } from "@/lib/server-fetch";
import Userpage from "./Userpage";
import Nodata from "@/components/mod/shared/Nodata";

export default async function Users() {

    const data = await serverFetch("/api/admin/user", {
        auth: "admin",
        cache: "no-store",
    });

    if (!data) {
        return (
            <Nodata
                title="Something went wrong, Failed to load Users, please try later"
                back={false}
            />
        );
    }


    return (
        <Userpage data={data} />
    )

}