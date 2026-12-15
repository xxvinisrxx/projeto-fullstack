import { catchError, map, Observable, of, OperatorFunction, startWith } from 'rxjs';
import { ApiError, toApiError } from '../../core/api/api-error';

export type LoadState<T> =
  { status: 'loading' } | { status: 'success'; data: T } | { status: 'error'; error: ApiError };

/** Wraps a request stream so templates can render loading, success and error states. */
export function toLoadState<T>(): OperatorFunction<T, LoadState<T>> {
  return (source: Observable<T>) =>
    source.pipe(
      map((data): LoadState<T> => ({ status: 'success', data })),
      catchError((error: unknown) =>
        of<LoadState<T>>({ status: 'error', error: toApiError(error) }),
      ),
      startWith<LoadState<T>>({ status: 'loading' }),
    );
}
