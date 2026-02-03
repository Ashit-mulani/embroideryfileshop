export function getS3KeyFromUrl(url: string): string | null {
    try {
        const { pathname } = new URL(url);
        return pathname.startsWith("/") ? pathname.slice(1) : pathname;
    } catch {
        return null;
    }
}
