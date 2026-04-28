import { useCallback } from 'react';
import { reportError } from './reportError';

/** Hook para reportar errores desde UI o callbacks sin acoplar a Sentry. */
export function useAppError(scope: string) {
  return useCallback(
    (error: unknown, meta?: Record<string, unknown>) => {
      reportError(error, { scope, ...meta });
    },
    [scope],
  );
}
