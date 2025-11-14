import { Input, InputGroup, InputLeftElement } from '@chakra-ui/react';
import { useRef } from 'react';
import { FaSearch } from 'react-icons/fa';
import { useSearchParams } from 'react-router';

export default function SearchInput() {
  const [searchParams, setSearchParams] = useSearchParams();
  const ref = useRef<HTMLInputElement>(null);

  function handleSearch() {
    const value = ref.current?.value || '';
    searchParams.set('search', value);
    setSearchParams(searchParams);
  }

  return (
    <InputGroup>
      <InputLeftElement children={<FaSearch />} />
      <Input
        borderRadius={20}
        ref={ref}
        name='Search games'
        placeholder='Search games...'
        variant='filled'
        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
      />
    </InputGroup>
  );
}
