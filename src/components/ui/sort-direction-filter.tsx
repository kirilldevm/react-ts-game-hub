import { Button, Icon } from '@chakra-ui/react';
import { useSearchParams } from 'react-router';
import {
  HiOutlineSortAscending,
  HiOutlineSortDescending,
} from 'react-icons/hi';

export default function SortDirectionFilter() {
  const [searchParams, setSearchParams] = useSearchParams();

  const sortDirection = searchParams.get('sort_direction') || 'asc';

  function handleSortDirectionChange() {
    const value = sortDirection === 'asc' ? 'desc' : 'asc';
    searchParams.set('sort_direction', value);
    setSearchParams(searchParams);
  }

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
