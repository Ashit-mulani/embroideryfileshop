import { AuthMode } from "@/types/route-type";
import { errorRes } from "@/utils/response";
import { headers, cookies } from "next/headers";
import { SuccessResponse } from "@/types/route-type";

interface ServerFetchOptions extends RequestInit {
  auth?: AuthMode;
}

const APP_URL = process.env.NEXT_PUBLIC_APP_URL as string;

export async function serverFetch<T>(
  url: string,
  options: ServerFetchOptions = {},
) {
  const authMode: AuthMode = options.auth ?? "guest";

  const cookieStore = await cookies();

  const cookieHeader = await headers();

  const cookie =
    cookieHeader.get("cookie") ??
    cookieStore
      .getAll()
      .map((c) => `${c.name}=${c.value}`)
      .join("; ");

  let res = await fetch(`${APP_URL}${url}`, {
    ...options,
    headers: {
      ...options.headers,
      Cookie: cookie,
    },
  });

  if (authMode === "guest") {
    if (!res.ok) {
      return errorRes("somthing went wrong, please try later", 500);
    }
    return await res.json();
  }

  const status = authMode === "admin" ? 403 : 401;

  const refreshEndpoint =
    authMode === "admin" ? "/api/admin/auth/refresh" : "/api/auth/refresh";

  let at = null;

  if (res.status == status) {
    try {
      const refreshRes = await fetch(`${APP_URL}${refreshEndpoint}`, {
        method: "POST",
        headers: {
          Cookie: cookie,
        },
      });
      if (!refreshRes.ok) {
        if (authMode === "admin") {
          return errorRes("ADMIN_SESSION_EXPIRED", 403);
        } else {
          return errorRes("USER_SESSION_EXPIRED", 401);
        }
      }

      const refreshResData = await refreshRes.json();

      at = refreshResData?.data?.at;
    } catch (error) {
      if (authMode === "admin") {
        return errorRes("ADMIN_SESSION_EXPIRED", 403);
      } else {
        return errorRes("USER_SESSION_EXPIRED", 401);
      }
    }
  }

  if (at) {
    res = await fetch(`${APP_URL}${url}`, {
      ...options,
      headers: {
        ...options.headers,
        Cookie: `access_token=${at}`,
      },
    });
  }

  if (!res.ok) {
    return errorRes("somthing went wrong, please try later", res.status);
  }

  const resData = (await res.json()) as SuccessResponse;

  if (!resData.success) {
    return null;
  }

  return resData.data;
}
