const MAX_IMAGE_SIZE = 2 * 1024 * 1024;

export const isAnyImageOversized = (
  images: File[] | null | undefined,
): boolean => {
  if (!images) return false;
  return images.some(
    (img: any) => img instanceof File && img.size > MAX_IMAGE_SIZE,
  );
};
