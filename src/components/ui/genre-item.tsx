import { getCroppedImageUrl } from '@/services/img-url';
import type { TGenre } from '@/types';
import { Button, HStack, Image, ListItem, Text } from '@chakra-ui/react';
import { useSearchParams } from 'react-router';

type Props = {
  genre: TGenre;
};
export default function GenreItem({ genre }: Props) {
  const [searchParams, setSearchParams] = useSearchParams();

  const genreSearch = searchParams.get('genres') || '';

  function handleChooseGenre(genreSlug: string) {
    if (genreSearch === genreSlug) {
      searchParams.delete('genres');
    } else {
      searchParams.set('genres', genreSlug);
    }
    setSearchParams(searchParams);
  }

  return (
    <ListItem key={genre.id} display={'flex'}>
      <Button
        onClick={() => handleChooseGenre(genre.slug)}
        variant='unstyled'
        borderRadius={'8px'}
        padding={1}
        _hover={{ bgColor: 'rgba(255, 255, 255, 0.115)' }}
        bgColor={`${
          genreSearch === genre.slug
            ? 'rgba(255, 255, 255, 0.115)'
            : 'transparent'
        }`}
        color={`${genreSearch === genre.slug ? 'white' : ''}`}
        flex={1}
      >
        <HStack>
          <Image
            src={getCroppedImageUrl(genre.image_background)}
            boxSize='32px'
            borderRadius={8}
          />
          <Text fontSize='lg' textOverflow={'ellipsis'} overflow={'hidden'}>
            {genre.name}
          </Text>
        </HStack>
      </Button>
    </ListItem>
  );
}
