/**
 * Display currency, localized: the Uzbek soʻm is written "so'm" in Uzbek but
 * romanized to "som" in Russian and English.
 */
export function currencyFor(locale?: string): string {
  return locale === "uz" ? "so'm" : "som";
}

/**
 * Group an integer's digits with a dot every three places: 1333000 → "1.333.000".
 * The soʻm convention; deterministic so it doesn't depend on runtime ICU data.
 */
export function groupThousands(value: number | string): string {
  const digits =
    typeof value === "number" ? Math.round(value).toString() : value;
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/** Format an amount as a grouped number followed by the currency label. */
export function money(amount: number, locale?: string): string {
  return `${groupThousands(amount)} ${currencyFor(locale)}`;
}
