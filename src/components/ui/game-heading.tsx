import { useGenresQuery, usePlatformsQuery } from '@/hooks';
import { useGameQueries } from '@/store';
import { Heading } from '@chakra-ui/react';
import { useSearchParams } from 'react-router';

export default function GameHeading() {
  const [searchParams] = useSearchParams();
  const {
    gameQuery: { genre: selectedGenre, platform: selectedPlatform },
  } = useGameQueries();
  const { data: platforms } = usePlatformsQuery();
  const { data: genres } = useGenresQuery();

  const genre = selectedGenre || searchParams.get('genres');
  const platformId = selectedPlatform || searchParams.get('platforms');

  const platform =
    platformId && platforms?.results.find((p) => p.id === +platformId)?.name;

  const genreName =
    genre && genres?.results.find((g) => g.slug === genre)?.name;

  const heading = `${platform || 'All'} ${genreName || ''} Games`;

  return <Heading as={'h1'}>{heading}</Heading>;
}
