import Verify from "@/components/mod/auth/VerifyClient";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Verify forAdmin={true} />
    </Suspense>
  );
}
