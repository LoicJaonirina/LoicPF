/**
 * Simple error reporting utility.
 * Replace with your preferred error tracking service (Sentry, etc.) if needed.
 */
export function reportError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  console.error("[Error]", error, context);
}
