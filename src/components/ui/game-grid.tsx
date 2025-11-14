import { useGamesQuery } from '@/hooks';
import { SimpleGrid } from '@chakra-ui/react';
import ErrorBox from './error-box';
import GameCard from './game-card';
import GameCardContainer from './game-card-container';
import GameCardSkeleton from './game-card-skeleton';
import { useEffect } from 'react';
import { useSearchParams } from 'react-router';

export default function GameGrid() {
  const [searchParams] = useSearchParams();

  const genres = searchParams.get('genres');
  const platforms = searchParams.get('platforms');

  const { data, error, isPending } = useGamesQuery({
    genres,
    platforms,
  });

  useEffect(() => {
    document.body.style.overflow = isPending ? 'hidden' : 'unset';
  }, [isPending]);

  return (
    <div>
      {error && <ErrorBox error={error.message} />}
      {!error && (
        <SimpleGrid columns={{ sm: 1, lg: 2, xl: 3, '2xl': 4 }} spacing={3}>
          {isPending &&
            Array.from({ length: 12 }).map((_, index) => (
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
