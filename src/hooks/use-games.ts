import { API } from '@/configs/api.config';
import { CACHE_KEYS } from '@/configs/cache-keys.config';
import { api } from '@/services/api';
import type { TFetchData, TGame } from '@/types';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useSearchParams } from 'react-router';
import ms from 'ms';
import { useGameQueries } from '@/store';

export function useGamesQuery() {
  const [searchParams] = useSearchParams();
  const {
    gameQuery: {
      search: globalSearch,
      genre,
      platform,
      sort: globalSort,
      sort_direction,
    },
  } = useGameQueries();

  const genres = genre || searchParams.get('genres');
  const platforms = platform || searchParams.get('platforms');
  const sort = globalSort || searchParams.get('sort');
  const sortDirection =
    sort_direction || searchParams.get('sort_direction') || 'asc';
  const search = globalSearch || searchParams.get('search') || '';

  const query = useMemo(
    () => ({
      genres,
      parent_platforms: platforms,
      ordering: sort && `${sortDirection === 'asc' ? '' : '-'}${sort}`,
      search,
    }),
    [genres, platforms, sort, sortDirection, search]
  );

  return useInfiniteQuery<TFetchData<TGame>>({
    queryKey: [CACHE_KEYS.GAMES, query],
    queryFn: ({ pageParam = 1 }) =>
      api
        .get<TFetchData<TGame>>(API.GAMES, {
          params: { page: pageParam, ...query },
        })
        .then((res) => res.data),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.next ? allPages.length + 1 : undefined;
    },
    staleTime: ms('24h'), // 1 day
  });
}
