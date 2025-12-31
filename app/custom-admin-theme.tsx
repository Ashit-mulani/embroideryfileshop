"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function AdminBodyTheme() {
  const path = usePathname();

  useEffect(() => {
    if (path && path.startsWith("/admin/dash")) {
      document.body.classList.add("dark");
      return () => {
        document.body.classList.remove("dark");
      };
    }
  }, [path]);

  return null;
}
