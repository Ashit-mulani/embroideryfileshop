import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname === "/admin/auth" || pathname === "/auth") {
    return;
  }

  const rt = req.cookies.get("refresh_token")?.value;
  const at = req.cookies.get("access_token")?.value;

  if (!rt) {
    if (pathname.startsWith("/admin")) {
      return NextResponse.redirect(new URL("/admin/auth", req.url));
    } else {
      return NextResponse.redirect(new URL("/auth", req.url));
    }
  }

  if (!at && rt) {
    const refreshUrl = pathname.includes("/admin")
      ? `${req.nextUrl.origin}/api/admin/auth/refresh`
      : `${req.nextUrl.origin}/api/auth/refresh`;

    try {
      const res = await fetch(refreshUrl, {
        method: "POST",
        headers: {
          Cookie: req.headers.get("cookie") || "",
        },
      });

      if (res.ok) {
        const nextResponse = NextResponse.next();

        const setCookie = res.headers.getSetCookie?.() || [
          res.headers.get("set-cookie"),
        ];

        if (setCookie) {
          setCookie.forEach((cookie) => {
            if (cookie) nextResponse.headers.append("Set-Cookie", cookie);
          });
        }

        return nextResponse;
      } else {
        return NextResponse.redirect(
          pathname.startsWith("/admin")
            ? new URL("/admin/auth", req.url)
            : new URL("/auth", req.url),
        );
      }
    } catch (error) {
      return NextResponse.redirect(
        pathname.startsWith("/admin")
          ? new URL("/admin/auth", req.url)
          : new URL("/auth", req.url),
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/dash/:path*", "/user", "/user/:path*"],
};
