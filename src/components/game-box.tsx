import { GridItem, Stack } from '@chakra-ui/react';
import GameHeading from './ui/game-heading';
import GameGrid from './ui/game-grid';
import Filters from './ui/filters';

export default function GameBox() {
  return (
    <GridItem colSpan={{ base: 2, lg: 1 }}>
      <Stack spacing={5}>
        <GameHeading />

        <Filters />

        <GameGrid />
      </Stack>
    </GridItem>
  );
}
