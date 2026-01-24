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

export async function getExchangeRate(
  from: string,
  to: string,
): Promise<number> {
  try {
    if (from === to) return 1;

    // This API supports USD as base
    if (from !== "USD") {
      throw new Error("Only USD base currency is supported");
    }

    const res = await fetch(
      "https://open.er-api.com/v6/latest/USD",
      { cache: "no-store" }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch exchange rates");
    }

    const data = await res.json();

    if (data?.result !== "success") {
      throw new Error("Exchange API error");
    }

    const rate = data?.rates?.[to];

    if (typeof rate !== "number") {
      throw new Error(`Currency ${to} not supported`);
    }

    return rate;
  } catch (error: any) {
    // you can customize this error handling as needed
    throw new Error(error?.message || "Unknown error occurred in getExchangeRate");
  }
}
