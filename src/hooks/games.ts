import { API } from '@/configs/api.config';
import { api } from '@/services/api';
import type { TFetchGames } from '@/types';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router';

export function useGamesQuery() {
  const [searchParams] = useSearchParams();

  const genres = searchParams.get('genres');
  const platforms = searchParams.get('platforms');
  const sort = searchParams.get('sort');
  const sortDirection = searchParams.get('sort_direction') || 'asc';
  const search = searchParams.get('search') || '';

  const query = {
    genres,
    platforms,
    ordering: `${sortDirection === 'asc' ? '' : '-'}${sort}`,
    search,
  };

  return useQuery({
    queryKey: ['games', query],
    queryFn: () =>
      api
        .get<TFetchGames>(API.GAMES, { params: query })
        .then((res) => res.data),
  });
}
