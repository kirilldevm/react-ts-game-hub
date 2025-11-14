import { usePlatformsQuery } from '@/hooks';
import { Heading } from '@chakra-ui/react';
import { useSearchParams } from 'react-router';

export default function GameHeading() {
  const [searchParams] = useSearchParams();
  const { data: platforms } = usePlatformsQuery();

  const genre = searchParams.get('genres');
  const platformId = searchParams.get('platforms');
  // const sort = searchParams.get('sort');
  // const sortDirection = searchParams.get('sort_direction') || 'asc';
  // const search = searchParams.get('search') || '';

  const platform =
    platformId && platforms?.results.find((p) => p.id === +platformId)?.name;

  const heading = `${platform || 'All'} ${
    (genre && genre[0].toUpperCase() + genre?.slice(1)) || ''
  } Games`;

  return <Heading as={'h1'}>{heading}</Heading>;
}
