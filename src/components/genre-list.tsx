import { useGenresQuery } from '@/hooks';
import { GridItem, Heading, List, Stack } from '@chakra-ui/react';
import GenreItem from './ui/genre-item';

export default function GenreList() {
  const { data: genres } = useGenresQuery();

  return (
    <Stack hideBelow={'lg'}>
      <GridItem>
        <Heading as='h2' size='lg' marginBottom={2} fontWeight='bold'>
          Genres
        </Heading>
        <List spacing={1}>
          {genres?.results.map((genre) => (
            <GenreItem key={genre.id} genre={genre} />
          ))}
        </List>
      </GridItem>
    </Stack>
  );
}
