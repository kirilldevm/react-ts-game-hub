import { API } from '@/configs/api.config';
import { CACHE_KEYS } from '@/configs/cache-keys.config';
import { api } from '@/services/api';
import type { TFetchGames } from '@/types';
import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useSearchParams } from 'react-router';

export function useGamesQuery() {
  const [searchParams] = useSearchParams();

  const genres = searchParams.get('genres');
  const platforms = searchParams.get('platforms');
  const sort = searchParams.get('sort');
  const sortDirection = searchParams.get('sort_direction') || 'asc';
  const search = searchParams.get('search') || '';

  const query = useMemo(
    () => ({
      genres,
      parent_platforms: platforms,
      ordering: sort && `${sortDirection === 'asc' ? '' : '-'}${sort}`,
      search,
    }),
    [genres, platforms, sort, sortDirection, search]
  );

  return useQuery({
    queryKey: [CACHE_KEYS.GAMES, query],
    queryFn: () =>
      api
        .get<TFetchGames>(API.GAMES, { params: query })
        .then((res) => res.data),
    // keepPreviousData: true,
  });
}
