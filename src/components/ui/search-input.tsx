import { useGameQueries } from '@/store';
import { Input, InputGroup, InputLeftElement } from '@chakra-ui/react';
import { useRef, useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { useNavigate, useSearchParams } from 'react-router';

export default function SearchInput() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    gameQuery: { search: globalSearch },
    setSearch: setSearchQuery,
  } = useGameQueries();
  const [search, setSearch] = useState(
    globalSearch || searchParams.get('search') || ''
  );
  const ref = useRef<HTMLInputElement>(null);

  function handleSearch() {
    const value = ref.current?.value || '';
    setSearchQuery(value);
    navigate('/');
    searchParams.set('search', value);
    setSearchParams(searchParams);
    ref.current?.blur();
  }

  return (
    <InputGroup>
      <InputLeftElement children={<FaSearch />} />
      <Input
        borderRadius={20}
        ref={ref}
        name='Search games'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder='Search games...'
        variant='filled'
        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
      />
    </InputGroup>
  );
}
