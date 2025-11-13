import { useGamesQuery } from '@/hooks';
import { Box, SimpleGrid } from '@chakra-ui/react';
import GameCard from './ui/game-card';
import GameCardSkeleton from './ui/game-card-skeleton';
import GameCardContainer from './ui/game-card-container';

export default function GameGrid() {
  const { data, error, isPending } = useGamesQuery();

  return (
    <div>
      {isPending && (
        <SimpleGrid columns={{ sm: 1, md: 2, lg: 3 }} spacing={10}>
          {Array.from({ length: 6 }).map((_, index) => (
            <GameCardContainer key={index}>
              <GameCardSkeleton />
            </GameCardContainer>
          ))}
        </SimpleGrid>
      )}
      {error && (
        <Box bg='tomato' w='100%' p={4} color='white'>
          This is the Box
        </Box>
      )}
      {!isPending && !error && (
        <SimpleGrid columns={{ sm: 1, md: 2, lg: 3 }} spacing={10}>
          {data?.results.map((game) => (
            <GameCardContainer key={game.id}>
              <GameCard game={game} />
            </GameCardContainer>
          ))}
        </SimpleGrid>
      )}
    </div>
  );
}
