export function getString(formData: FormData, key: string): string | undefined {
  const value = formData.get(key);
  return typeof value === "string" && value.trim() !== "" ? value : undefined;
}

export function getBoolean(
  formData: FormData,
  key: string,
): boolean | undefined {
  if (!formData.has(key)) return undefined;
  return formData.get(key) === "true";
}

export function getNumber(formData: FormData, key: string): number | undefined {
  if (!formData.has(key)) return undefined;
  const num = Number(formData.get(key));
  return Number.isFinite(num) ? num : undefined;
}

export function getFile(formData: FormData, key: string): File | undefined {
  const value = formData.get(key);
  return value instanceof File && value.size > 0 ? value : undefined;
}

export function getFiles(formData: FormData, key: string): File[] {
  const files = formData.getAll(key);
  return files.filter((f): f is File => f instanceof File);
}

export function getStringArray(formData: FormData, field: string): string[] {
  const entries = formData.getAll(field);
  if (entries.length > 1) {
    return entries
      .filter((v) => typeof v === "string")
      .map((v) => (v as string).trim())
      .filter((v) => v.length > 0);
  } else if (entries.length === 1 && typeof entries[0] === "string") {
    return (entries[0] as string)
      .split(",")
      .map((v) => v.trim())
      .filter(Boolean);
  }
  return [];
}

export type CategoryFormData = {
  name?: string;
  parentCategoryId?: string;
  isActive?: boolean;
  sortOrder?: number;
  discount?: number;
  seoTitle?: string;
  seoDescription?: string;
  image?: File | null;
};

export type ProductFormData = {
  title?: string;
  description?: string;
  price?: number;
  discount?: number;
  categoryId?: string;
  productDetails?: string;
  isActive?: boolean;
  keywords?: string | null;
  file?: File | null;
  images?: File[];
};

export type LayoutFormData = {
  banner?: File | null;
  categoriesIds?: string[];
  productsIds?: string[];
};
