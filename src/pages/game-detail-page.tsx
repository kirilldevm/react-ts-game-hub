import GameAttributes from '@/components/game-attributes';
import ExpandableText from '@/components/ui/expandable-text';
import GameTrailer from '@/components/ui/game-trailer';
import { useGameQuery } from '@/hooks';
import { Flex, Heading, Spinner } from '@chakra-ui/react';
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
    <>
      <Heading as='h1'>{game.name}</Heading>
      <ExpandableText>{game.description_raw}</ExpandableText>
      <GameAttributes game={game} />
      <GameTrailer gameId={game.id} />
    </>
  );
}
