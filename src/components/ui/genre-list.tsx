import { useGenresQuery } from '@/hooks';
import ErrorBox from './error-box';
import { SkeletonText } from '@chakra-ui/react';

export default function GenreList() {
  const { data: genres, error, isPending } = useGenresQuery();

  return (
    <>
      {error && <ErrorBox error={error.message} />}
      {isPending && <SkeletonText />}
      <ul>
        {genres?.results.map((genre) => (
          <li key={genre.id}>{genre.name}</li>
        ))}
      </ul>
    </>
  );
}
