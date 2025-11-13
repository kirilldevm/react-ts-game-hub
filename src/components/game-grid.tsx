import { useGamesQuery } from '@/hooks';
import { Box, SimpleGrid } from '@chakra-ui/react';
import GameCard from './ui/game-card';

export default function GameGrid() {
  const { data, error, isPending } = useGamesQuery();

  return (
    <div>
      {isPending && <div>Loading...</div>}
      {error && (
        <Box bg='tomato' w='100%' p={4} color='white'>
          This is the Box
        </Box>
      )}
      {!isPending && !error && (
        <SimpleGrid columns={{ sm: 1, md: 2, lg: 3 }} spacing={10}>
          {data?.results.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </SimpleGrid>
      )}
    </div>
  );
}
