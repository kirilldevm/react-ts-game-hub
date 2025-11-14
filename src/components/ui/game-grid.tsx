import { useGamesQuery } from '@/hooks';
import { SimpleGrid } from '@chakra-ui/react';
import ErrorBox from './error-box';
import GameCard from './game-card';
import GameCardContainer from './game-card-container';
import GameCardSkeleton from './game-card-skeleton';
import { useEffect } from 'react';

export default function GameGrid() {
  const { data, error, isPending } = useGamesQuery();

  useEffect(() => {
    document.body.style.overflow = isPending ? 'hidden' : 'unset';
  }, [isPending]);

  return (
    <div>
      {error && <ErrorBox error={error.message} />}
      {!error && (
        <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} spacing={3}>
          {isPending &&
            Array.from({ length: 12 }).map((_, index) => (
              <GameCardContainer key={index}>
                <GameCardSkeleton />
              </GameCardContainer>
            ))}
          {!isPending &&
            !error &&
            data?.results?.map((game) => (
              <GameCardContainer key={game.id}>
                <GameCard game={game} />
              </GameCardContainer>
            ))}
        </SimpleGrid>
      )}
    </div>
  );
}
