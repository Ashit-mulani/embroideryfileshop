export function getDiscountedPrice(price: number, discount: number): number {
  return Math.floor(price - (price * discount) / 100);
}
