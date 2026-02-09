"use client";

import { useEffect } from "react";

export default function TawkTo() {
    useEffect(() => {
        (window as any).Tawk_API = (window as any).Tawk_API || {};
        (window as any).Tawk_LoadStart = new Date();
        if (!document.getElementById("tawk-script")) {
            const s1 = document.createElement("script");
            s1.id = "tawk-script";
            s1.async = true;
            s1.src = process.env.NEXT_PUBLIC_TAWK_URL!;
            s1.charset = "UTF-8";
            s1.setAttribute("crossorigin", "*");

            const s0 = document.getElementsByTagName("script")[0];
            s0.parentNode?.insertBefore(s1, s0);
        }
    }, []);

    return null;
}   