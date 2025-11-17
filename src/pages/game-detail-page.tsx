import GameAttributes from '@/components/game-attributes';
import ExpandableText from '@/components/ui/expandable-text';
import GameScreenshots from '@/components/ui/game-screenshots';
import GameTrailer from '@/components/ui/game-trailer';
import { useGameQuery } from '@/hooks';
import { Flex, GridItem, Heading, SimpleGrid, Spinner } from '@chakra-ui/react';
import { useParams } from 'react-router';

export default function GameDetailPage() {
  const { slug } = useParams();

  const { data: game, isPending, error } = useGameQuery(slug!);

  if (isPending)
    return (
      <Flex height={'100%'} justifyContent={'center'} alignItems={'center'}>
        <Spinner />
      </Flex>
    );

  if (error || !game) throw error;

  return (
    <SimpleGrid columns={{ base: 1, md: 2 }} gap={5} paddingTop={5}>
      <GridItem>
        <Heading as='h1'>{game.name}</Heading>
        <ExpandableText>{game.description_raw}</ExpandableText>
        <GameAttributes game={game} />
      </GridItem>

      <GridItem>
        <GameTrailer gameId={game.id} />
        <GameScreenshots gameId={game.id} />
      </GridItem>
    </SimpleGrid>
  );
}
