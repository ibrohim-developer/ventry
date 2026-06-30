/* Placeholder amounts are in arbitrary units; scale to plausible so'm. */
export const SOM_RATE = 1000;

export function som(n: number): string {
  return Math.round(n * SOM_RATE).toLocaleString("ru-RU") + " so'm";
}
