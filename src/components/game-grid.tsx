import { useGamesQuery } from '@/hooks';
import { SimpleGrid } from '@chakra-ui/react';
import ErrorBox from './ui/error-box';
import GameCard from './ui/game-card';
import GameCardContainer from './ui/game-card-container';
import GameCardSkeleton from './ui/game-card-skeleton';

export default function GameGrid() {
  const { data, error, isPending } = useGamesQuery();

  return (
    <div>
      {error && <ErrorBox error={error.message} />}
      {!error && (
        <SimpleGrid columns={{ sm: 1, md: 2, lg: 3 }} spacing={5}>
          {isPending &&
            Array.from({ length: 6 }).map((_, index) => (
              <GameCardContainer key={index}>
                <GameCardSkeleton />
              </GameCardContainer>
            ))}
          {!isPending &&
            !error &&
            data?.results.map((game) => (
              <GameCardContainer key={game.id}>
                <GameCard game={game} />
              </GameCardContainer>
            ))}
        </SimpleGrid>
      )}
    </div>
  );
}
