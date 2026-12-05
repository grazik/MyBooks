import type { PageLoad } from './$types';
import { booksQuery } from '#lib/queries/book.ts';
import { QueryError, toQueryError } from '#lib/QueryError.ts';

export const load: PageLoad = async ({ parent, fetch }) => {
  const { gqlClient } = await parent();

  const books = gqlClient
    .query(booksQuery, {}, { fetch })
    .toPromise()
    .then((result) => {
      if (result.error) {
        throw toQueryError(result.error);
      }

      if (!result.data) {
        throw new QueryError('server');
      }
      return result.data.books;
    });

  // Mark the rejection as handled before {#await} attaches its own handler.
  books.catch(() => {});

  return { books };
};
