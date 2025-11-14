import { useGenresQuery } from '@/hooks';
import { Heading, List, SkeletonText } from '@chakra-ui/react';
import ErrorBox from './error-box';
import GenreItem from './genre-item';

export default function GenreList() {
  const { data: genres, error, isPending } = useGenresQuery();

  return (
    <>
      <Heading as='h2' marginBottom={2} marginTop={2} fontWeight='bold'>
        Genres
      </Heading>
      {error && <ErrorBox error={error.message} />}
      {isPending &&
        Array.from({ length: 9 }).map((_, index) => (
          <SkeletonText key={index} />
        ))}
      <List spacing={1}>
        {genres?.results.map((genre) => (
          <GenreItem key={genre.id} genre={genre} />
        ))}
      </List>
    </>
  );
}
