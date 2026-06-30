/**
 * Localized date formatting.
 *
 * Uzbek (Latin) has spotty CLDR coverage in some browsers, so
 * `toLocaleDateString("uz", …)` falls back to the root locale and renders
 * months as "M06" instead of a real name. We ship the Uzbek names ourselves and
 * keep using Intl for `ru`/`en`, which have reliable data and correct grammar.
 */

// Uzbek (Latin) month names, indexed by Date#getMonth (0 = January).
const UZ_MONTHS = [
  "Yanvar",
  "Fevral",
  "Mart",
  "Aprel",
  "May",
  "Iyun",
  "Iyul",
  "Avgust",
  "Sentabr",
  "Oktabr",
  "Noyabr",
  "Dekabr",
];

// Short weekday names, indexed by Date#getDay (0 = Sunday). Matches the
// abbreviations used in the calendar weekday header.
const UZ_WEEKDAYS_SHORT = ["Ya", "Du", "Se", "Ch", "Pa", "Ju", "Sh"];

function isUz(locale: string): boolean {
  return locale.toLowerCase().startsWith("uz");
}

/** "Iyun 2026" — month name + year, for a calendar header. */
export function formatMonthYear(date: Date, locale: string): string {
  if (isUz(locale)) {
    return `${UZ_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  }
  return date.toLocaleDateString(locale, { month: "long", year: "numeric" });
}

/** "Du, 1 Iyun 2026" — short weekday + day + month + year. */
export function formatLongDate(date: Date, locale: string): string {
  if (isUz(locale)) {
    return `${UZ_WEEKDAYS_SHORT[date.getDay()]}, ${date.getDate()} ${UZ_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  }
  return date.toLocaleDateString(locale, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
