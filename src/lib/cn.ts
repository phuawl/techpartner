/** Minimal className joiner — avoids a dependency for a one-line helper. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
