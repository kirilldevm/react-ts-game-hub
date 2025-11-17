import GameBox from '@/components/game-box';
import GenreList from '@/components/genre-list';
import { Grid } from '@chakra-ui/react';

export default function HomePage() {
  return (
    <Grid
      templateColumns={{
        base: 'auto 1fr',
        lg: '200px 1fr',
      }}
      templateRows={{
        base: 'auto auto 1fr',
        lg: '1fr',
      }}
      rowGap={4}
      columnGap={{ base: 3, lg: 6 }}
    >
      <GenreList />
      <GameBox />
    </Grid>
  );
}
