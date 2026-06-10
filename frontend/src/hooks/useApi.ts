import { useState, useCallback, useRef } from 'react';
import { AxiosError } from 'axios';

interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface UseApiReturn<T> extends ApiState<T> {
  execute: (...args: unknown[]) => Promise<T | null>;
  reset: () => void;
}

/**
 * Generic hook for wrapping async API calls with loading/error state.
 */
export function useApi<T>(
  apiFunc: (...args: unknown[]) => Promise<{ data: T }>,
  immediate = false,
  initialArgs: unknown[] = []
): UseApiReturn<T> {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: immediate,
    error: null,
  });

  const isMounted = useRef(true);

  const execute = useCallback(
    async (...args: unknown[]): Promise<T | null> => {
      setState((s) => ({ ...s, loading: true, error: null }));
      try {
        const res = await apiFunc(...(args.length ? args : initialArgs));
        if (isMounted.current) {
          setState({ data: res.data, loading: false, error: null });
        }
        return res.data;
      } catch (err) {
        const message =
          err instanceof AxiosError
            ? err.response?.data?.error || err.message
            : 'An unexpected error occurred';
        if (isMounted.current) {
          setState((s) => ({ ...s, loading: false, error: message }));
        }
        return null;
      }
    },
    [apiFunc] // eslint-disable-line react-hooks/exhaustive-deps
  );

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);

  return { ...state, execute, reset };
}
