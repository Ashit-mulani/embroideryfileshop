import { cookies } from "next/headers";
import {
  ACCESS_TOKEN_AGE,
  ACCESS_TOKEN_COOKIE_NAME,
  REFRESH_TOKEN_AGE,
  REFRESH_TOKEN_COOKIE_NAME,
} from "@/lib/constant/cookies";

const isProd = process.env.NODE_ENV === "production";

// Access token utils

export async function setAccessToken(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(ACCESS_TOKEN_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_TOKEN_AGE,
  });
}

export async function getAccessToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(ACCESS_TOKEN_COOKIE_NAME)?.value || null;
}

export async function clearAccessToken() {
  const cookieStore = await cookies();
  cookieStore.delete(ACCESS_TOKEN_COOKIE_NAME);
}

// Refresh token utils

export async function setRefreshToken(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(REFRESH_TOKEN_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: REFRESH_TOKEN_AGE,
  });
}

export async function getRefreshToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(REFRESH_TOKEN_COOKIE_NAME)?.value || null;
}

export async function clearRefreshToken() {
  const cookieStore = await cookies();
  cookieStore.delete(REFRESH_TOKEN_COOKIE_NAME);
}

export async function clearAuthCookies() {
  await clearAccessToken();
  await clearRefreshToken();
}
