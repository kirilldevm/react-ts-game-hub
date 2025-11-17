import { useGameQueries } from '@/store';
import { Button, Menu, MenuButton, MenuItem, MenuList } from '@chakra-ui/react';
import { FaChevronDown } from 'react-icons/fa';
import { useSearchParams } from 'react-router';

const sortOrders = [
  { value: '', label: 'Relevant' },
  { value: 'added', label: 'Date added' },
  { value: 'name', label: 'Name' },
  { value: 'released', label: 'Release date' },
  { value: 'metacritic', label: 'Popularity' },
  { value: 'rating', label: 'Average rating' },
];

export default function SortFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    gameQuery: { sort },
    setSort,
  } = useGameQueries();

  const sortOrder = sort || searchParams.get('sort') || '';

  function handleSortOrderChange(value: string) {
    setSort(value);
    searchParams.set('sort', value);
    setSearchParams(searchParams);
  }

  return (
    <Menu>
      <MenuButton as={Button} rightIcon={<FaChevronDown />}>
        Sort by:{' '}
        {sortOrders.find((s) => s.value === sortOrder)?.label || 'Sort by:'}
      </MenuButton>
      <MenuList>
        {sortOrders.map((sortOrder) => (
          <MenuItem
            key={sortOrder.value}
            onClick={() => handleSortOrderChange(sortOrder.value)}
          >
            {sortOrder.label}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
}
