export const ALLOWED_CURRENCIES = [
  "AUD", // Australian Dollar
  "BRL", // Brazilian Real
  "CAD", // Canadian Dollar
  "CZK", // Czech Koruna
  "DKK", // Danish Krone
  "EUR", // Euro
  "HKD", // Hong Kong Dollar
  "HUF", // Hungarian Forint
  "ILS", // Israeli New Shekel
  "JPY", // Japanese Yen
  "MYR", // Malaysian Ringgit
  "MXN", // Mexican Peso
  "TWD", // New Taiwan Dollar
  "NZD", // New Zealand Dollar
  "NOK", // Norwegian Krone
  "PHP", // Philippine Peso
  "PLN", // Polish Zloty
  "GBP", // Pound Sterling
  "RUB", // Russian Ruble
  "SGD", // Singapore Dollar
  "SEK", // Swedish Krona
  "CHF", // Swiss Franc
  "THB", // Thai Baht
  "USD", // United States Dollar
] as const;

export type AllowedCurrency = (typeof ALLOWED_CURRENCIES)[number];

export function validateCurrency(currency: unknown): AllowedCurrency {
  if (typeof currency !== "string") {
    throw new Error("Currency must be a string");
  }

  const upper = currency.toUpperCase();

  if (!ALLOWED_CURRENCIES.includes(upper as AllowedCurrency)) {
    throw new Error(`Currency ${currency} is not supported`);
  }

  return upper as AllowedCurrency;
}
