export function extractObjectKeyFromUrl(url: string): string {
  if (!url) return "";
  const baseUrl = process.env.AWS_S3_PUBLIC_URL || "";
  if (baseUrl && url.startsWith(baseUrl)) {
    return url.replace(baseUrl + "/", "");
  }
  const idx = url.indexOf("/ecommerce/");
  if (idx !== -1) {
    return url.substring(idx + 1);
  }
  return url;
}
