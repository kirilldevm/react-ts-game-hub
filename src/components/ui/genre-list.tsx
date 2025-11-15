import { useGenresQuery } from '@/hooks';
import { Heading, List } from '@chakra-ui/react';
import GenreItem from './genre-item';
import { GENRES } from '@/data/genres.data';

export default function GenreList() {
  const { data: genres } = useGenresQuery();

  const genresData = genres?.results || GENRES;

  return (
    <>
      <Heading as='h2' size='lg' marginBottom={2} fontWeight='bold'>
        Genres
      </Heading>
      <List spacing={1}>
        {genresData.map((genre) => (
          <GenreItem key={genre.id} genre={genre} />
        ))}
      </List>
    </>
  );
}
