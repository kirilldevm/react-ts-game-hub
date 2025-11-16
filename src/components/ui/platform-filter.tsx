import { usePlatformsQuery } from '@/hooks';
import { useGameQueries } from '@/store';
import { Button, Menu, MenuButton, MenuItem, MenuList } from '@chakra-ui/react';
import { FaChevronDown } from 'react-icons/fa';
import { useSearchParams } from 'react-router';

export default function PlatformFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: platforms, error } = usePlatformsQuery();
  const {
    gameQuery: { platform },
    setPlatform,
  } = useGameQueries();

  const platformId = platform || searchParams.get('platforms') || '';

  if (error) return null;

  function handleChange(id: number) {
    if (id === 0) {
      searchParams.delete('platforms');
      setPlatform('');
    } else if (id === +platformId) {
      searchParams.delete('platforms');
      setPlatform('');
    } else {
      searchParams.set('platforms', id + '');
      setPlatform(id + '');
    }
    setSearchParams(searchParams);
  }

  return (
    <Menu>
      <MenuButton as={Button} rightIcon={<FaChevronDown />}>
        {platforms?.results.find((p) => p.id === +platformId)?.name ||
          'All Platforms'}
      </MenuButton>
      <MenuList>
        <MenuItem onClick={() => handleChange(0)}>All Platforms</MenuItem>
        {platforms?.results.map((platform) => (
          <MenuItem key={platform.id} onClick={() => handleChange(platform.id)}>
            {platform.name}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
}
