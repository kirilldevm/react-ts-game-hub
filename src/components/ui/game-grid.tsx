import { useGamesQuery } from '@/hooks';
import { SimpleGrid } from '@chakra-ui/react';
import ErrorBox from './error-box';
import GameCard from './game-card';
import GameCardContainer from './game-card-container';
import GameCardSkeleton from './game-card-skeleton';
import { useEffect } from 'react';

export default function GameGrid() {
  const { data, error, isPending } = useGamesQuery();

  const games = data?.results || [];

  console.log(games);

  useEffect(() => {
    document.body.style.overflow = isPending ? 'hidden' : 'unset';
  }, [isPending]);

  if (error) return <ErrorBox error={error.message} />;

  return (
    <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} spacing={3}>
      {isPending &&
        Array.from({ length: 12 }).map((_, index) => (
          <GameCardContainer key={index}>
            <GameCardSkeleton />
          </GameCardContainer>
        ))}
      {!isPending &&
        games.map((game) => (
          <GameCardContainer key={game.id}>
            <GameCard game={game} />
          </GameCardContainer>
        ))}
    </SimpleGrid>
  );
}
