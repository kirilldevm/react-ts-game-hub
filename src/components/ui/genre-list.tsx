import { useGenresQuery } from '@/hooks';
import { getCroppedImageUrl } from '@/services/img-url';
import {
  Button,
  HStack,
  Image,
  List,
  ListItem,
  SkeletonText,
  Text,
} from '@chakra-ui/react';
import ErrorBox from './error-box';

export default function GenreList() {
  const { data: genres, error, isPending } = useGenresQuery();

  return (
    <>
      {error && <ErrorBox error={error.message} />}
      {isPending &&
        Array.from({ length: 9 }).map((_, index) => (
          <SkeletonText key={index} />
        ))}
      <List spacing={2}>
        {genres?.results.map((genre) => (
          <ListItem key={genre.id}>
            <Button variant='link'>
              <HStack>
                <Image
                  src={getCroppedImageUrl(genre.image_background)}
                  boxSize='32px'
                  borderRadius={8}
                />
                <Text
                  fontSize='lg'
                  textOverflow={'ellipsis'}
                  overflow={'hidden'}
                >
                  {genre.name}
                </Text>
              </HStack>
            </Button>
          </ListItem>
        ))}
      </List>
    </>
  );
}
