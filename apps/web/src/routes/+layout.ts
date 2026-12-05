import type { LayoutLoad } from './$types';
import { Client, fetchExchange } from '@urql/core';

export const ssr = false;

export const load: LayoutLoad = () => {
  const client = new Client({
    url: '/api/graphql',
    exchanges: [fetchExchange],
    preferGetMethod: false,
  });

  return {
    gqlClient: client,
  };
};
