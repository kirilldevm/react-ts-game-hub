import { Flex, Text } from '@chakra-ui/react';
import PlatformFilter from './platform-filter';
import SortDirectionFilter from './sort-direction-filter';
import SortFilter from './sort-filter';
import { useSearchParams } from 'react-router';
import { useGameQueries } from '@/store';

export default function Filters() {
  const [searchPArams] = useSearchParams();
  const {
    gameQuery: { genre, platform },
  } = useGameQueries();

  const genresFilter = genre || searchPArams.get('genres');
  const searchFilter = platform || searchPArams.get('search');

  const filters = [genresFilter, searchFilter].filter((v) => Boolean(v)).length;
  return (
    <Flex
      flexDirection={'row'}
      columnGap={4}
      rowGap={4}
      flexWrap={'wrap'}
      alignItems={'center'}
    >
      <PlatformFilter />
      <SortFilter />
      <SortDirectionFilter />

      {filters > 0 && (
        <Text fontSize={'sm'} fontWeight={'bold'} textTransform={'uppercase'}>
          +{filters} more filter
        </Text>
      )}
    </Flex>
  );
}
