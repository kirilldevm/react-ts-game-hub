import { Button, Icon } from '@chakra-ui/react';
import { useSearchParams } from 'react-router';
import {
  HiOutlineSortAscending,
  HiOutlineSortDescending,
} from 'react-icons/hi';
import { useGameQueries } from '@/store';
import { useEffect } from 'react';

export default function SortDirectionFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    gameQuery: { sort_direction, sort },
    setSortDirection,
  } = useGameQueries();

  const sortDirection =
    sort_direction || searchParams.get('sort_direction') || 'asc';

  const selectedSort = sort || searchParams.get('sort') || '';

  function handleSortDirectionChange() {
    const value = sortDirection === 'asc' ? 'desc' : 'asc';
    setSortDirection(value);
    searchParams.set('sort_direction', value);
    setSearchParams(searchParams);
  }

  useEffect(() => {
    if (!selectedSort) {
      setSortDirection('');
      searchParams.delete('sort_direction');
      setSearchParams(searchParams);
    }
  }, [selectedSort, setSortDirection, searchParams, setSearchParams]);

  if (!selectedSort) return null;

  return (
    <Button size={'md'} onClick={() => handleSortDirectionChange()}>
      <Icon
        as={
          sortDirection === 'asc'
            ? HiOutlineSortAscending
            : HiOutlineSortDescending
        }
      />
    </Button>
  );
}
