"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import NProgress from "nprogress";
import "nprogress/nprogress.css";

NProgress.configure({
  showSpinner: false,
  trickleSpeed: 200,
  minimum: 0.08,
  speed: 400,
});

type ResourceEntry = PerformanceResourceTiming & { initiatorType?: string };
type Timer = ReturnType<typeof setTimeout> | null;

export const Jsloader = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Helper to check if loader should be suppressed
  const isAuthRoute = pathname === "/auth" || pathname === "/admin/auth";

  const navigationStart = useRef<number | null>(null);
  const progressStarted = useRef<boolean>(false);
  const slowNavTimer = useRef<Timer>(null);

  useEffect(() => {
    if (progressStarted.current) {
      NProgress.done();
      progressStarted.current = false;
    }

    navigationStart.current = null;

    if (slowNavTimer.current) {
      clearTimeout(slowNavTimer.current);
      slowNavTimer.current = null;
    }
  }, [pathname, searchParams]);

  const startProgress = () => {
    if (isAuthRoute) return;
    if (!progressStarted.current) {
      progressStarted.current = true;
      NProgress.start();
    }
  };

  const isNextJsResource = (entry: ResourceEntry) => {
    return (
      entry.initiatorType === "script" ||
      entry.name.includes("/_next/static/chunks/") ||
      entry.name.includes("/_next/static/")
    );
  };

  const isNetworkLoad = (entry: ResourceEntry) => entry.transferSize > 0;

  useEffect(() => {
    if (isAuthRoute) {
      // In case loader was shown previously, make sure to finish it
      NProgress.done();
      progressStarted.current = false;
      return;
    }

    const observer = new PerformanceObserver((list) => {
      if (!navigationStart.current) return;

      for (const entry of list.getEntries() as ResourceEntry[]) {
        if (entry.startTime < navigationStart.current) continue;
        if (!isNextJsResource(entry)) continue;

        if (isNetworkLoad(entry)) {
          startProgress();
          break;
        }
      }
    });

    try {
      observer.observe({ type: "resource", buffered: true });
    } catch {}

    const beginNavigation = () => {
      if (isAuthRoute) return;
      navigationStart.current = performance.now();
      progressStarted.current = false;

      slowNavTimer.current = setTimeout(() => {
        if (!progressStarted.current && !isAuthRoute) startProgress();
      }, 500);
    };

    const handleClick = (e: MouseEvent) => {
      if (isAuthRoute) return;
      const target = e.target as HTMLElement | null;
      const link = target?.closest("a");
      if (!link) return;
      if (!(link instanceof HTMLAnchorElement)) return;

      if (link.target === "_blank") return;
      if (link.hasAttribute("download")) return;

      const href = link.getAttribute("href");
      if (!href) return;

      if (
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("blob:") ||
        href.startsWith("data:")
      ) {
        return;
      }

      if (!href.startsWith("/") && !href.startsWith(location.origin)) return;

      const next = new URL(link.href, location.href);
      const current = new URL(location.href);

      if (
        next.pathname !== current.pathname ||
        next.search !== current.search
      ) {
        beginNavigation();
      }
    };

    document.addEventListener("click", handleClick);

    return () => {
      observer.disconnect();
      document.removeEventListener("click", handleClick);

      if (slowNavTimer.current) clearTimeout(slowNavTimer.current);
    };
  }, [isAuthRoute]); // re-run effect if route changes

  return null;
};
