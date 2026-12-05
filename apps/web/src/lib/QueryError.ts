import type { CombinedError } from '@urql/core';

export type QueryErrorKind = 'unavailable' | 'server';

export class QueryError extends Error {
  readonly kind: QueryErrorKind;

  constructor(kind: QueryErrorKind, options?: ErrorOptions) {
    super(kind === 'unavailable' ? 'Server unavailable' : 'Server error', options);
    this.name = 'QueryError';
    this.kind = kind;
  }
}

export function toQueryError(error: CombinedError): QueryError {
  return new QueryError(error.networkError ? 'unavailable' : 'server', {
    cause: error,
  });
}
