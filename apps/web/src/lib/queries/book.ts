import { graphql } from '#graphql';

export const booksQuery = graphql(`
  query Books {
    books {
      title
      id
      createdAt
    }
  }
`);
