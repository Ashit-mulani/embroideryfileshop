// utils/request.ts
export function getIdFromRequest(req: Request): string | null {
  const url = new URL(req.url);
  const segments = url.pathname.split("/").filter(Boolean);
  return segments.at(-1) ?? null;
}

export function getQuery(req: Request): { [key: string]: string } {
  const url = new URL(req.url);
  return Object.fromEntries(url.searchParams.entries());
}
