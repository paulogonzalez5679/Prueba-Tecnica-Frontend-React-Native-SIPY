export type ReportMeta = Record<string, unknown> | undefined;

type ErrorListener = (error: unknown, meta?: ReportMeta) => void;

let listener: ErrorListener | undefined;

/** Permite enganchar Sentry u otro backend en un solo sitio. */
export function subscribeToAppErrors(fn: ErrorListener) {
  listener = fn;
  return () => {
    listener = undefined;
  };
}

export function reportError(error: unknown, meta?: ReportMeta) {
  if (__DEV__) {
    console.error('[AppError]', error, meta ?? '');
  }
  listener?.(error, meta);
}
