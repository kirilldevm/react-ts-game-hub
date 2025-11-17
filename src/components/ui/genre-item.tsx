import { getCroppedImageUrl } from '@/services/img-url';
import { useGameQueries } from '@/store';
import type { TGenre } from '@/types';
import { Button, HStack, Image, ListItem, Text } from '@chakra-ui/react';
import { useSearchParams } from 'react-router';

type Props = {
  genre: TGenre;
};
export default function GenreItem({ genre }: Props) {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    gameQuery: { genre: selectedGenre },
    setGenre,
  } = useGameQueries();

  const genreSearch = selectedGenre || searchParams.get('genres') || '';

  function handleChooseGenre(genreSlug: string) {
    if (genreSearch === genreSlug) {
      searchParams.delete('genres');
      setGenre('');
    } else {
      searchParams.set('genres', genreSlug);
      setGenre(genreSlug);
    }
    setSearchParams(searchParams);
  }

  const isSelected = genreSearch === genre.slug;

  return (
    <ListItem key={genre.id} display={'flex'}>
      <Button
        onClick={() => handleChooseGenre(genre.slug)}
        height={'100%'}
        variant='unstyled'
        borderRadius={'8px'}
        padding={1}
        bgColor={isSelected ? 'gray.100' : 'transparent'}
        color='inherit'
        _hover={{
          bgColor: isSelected ? 'gray.100' : 'gray.100',
        }}
        _dark={{
          bgColor: isSelected ? 'whiteAlpha.200' : 'transparent',
          _hover: {
            bgColor: isSelected ? 'whiteAlpha.300' : 'whiteAlpha.200',
          },
        }}
        flex={1}
      >
        <HStack>
          <Image
            src={getCroppedImageUrl(genre.image_background)}
            boxSize='32px'
            objectFit='cover'
            borderRadius={8}
          />
          <Text
            fontSize='lg'
            textOverflow={'overflow'}
            whiteSpace={'break-spaces'}
            textAlign={'start'}
          >
            {genre.name}
          </Text>
        </HStack>
      </Button>
    </ListItem>
  );
}
