import { useGameScreenshotsQuery } from '@/hooks';
import { GridItem, SimpleGrid } from '@chakra-ui/react';

type Props = {
  gameId: number;
};

export default function GameScreenshots({ gameId }: Props) {
  const {
    data: screenshots,
    isPending,
    error,
  } = useGameScreenshotsQuery(gameId);

  if (isPending) return null;
  if (error) throw error;

  return (
    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={2}>
      {screenshots?.results.map((screenshot) => (
        <GridItem key={screenshot.id} as='img' src={screenshot.image} />
      ))}
    </SimpleGrid>
  );
}
