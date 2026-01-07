"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function AdminBodyTheme() {
  const path = usePathname();

  useEffect(() => {
    if (path && path.startsWith("/admin/dash")) {
      document.body.classList.add("admin");
      return () => {
        document.body.classList.remove("admin");
      };
    }
  }, [path]);

  return null;
}
