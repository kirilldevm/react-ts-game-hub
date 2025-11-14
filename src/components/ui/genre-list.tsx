import { useGenresQuery } from '@/hooks';
import ErrorBox from './error-box';
import {
  HStack,
  Image,
  List,
  ListItem,
  SkeletonText,
  Text,
} from '@chakra-ui/react';
import { getCroppedImageUrl } from '@/services/img-url';

export default function GenreList() {
  const { data: genres, error, isPending } = useGenresQuery();

  return (
    <>
      {error && <ErrorBox error={error.message} />}
      {isPending && <SkeletonText />}
      <List spacing={2}>
        {genres?.results.map((genre) => (
          <ListItem key={genre.id}>
            <HStack>
              <Image
                src={getCroppedImageUrl(genre.image_background)}
                boxSize='32px'
                borderRadius={8}
              />
              <Text fontSize='lg'>{genre.name}</Text>
            </HStack>
          </ListItem>
        ))}
      </List>
    </>
  );
}
