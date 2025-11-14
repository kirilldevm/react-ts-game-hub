import { Box, Grid, GridItem, Stack } from '@chakra-ui/react';
import NavBar from './components/ui/nav-bar';
import GameGrid from './components/ui/game-grid';
import GenreList from './components/ui/genre-list';

function App() {
  return (
    <Box padding={4} paddingX={6} maxWidth={'1280px'} margin={'0 auto'}>
      <Grid
        templateColumns={{
          base: '1fr',
          lg: '200px 1fr',
        }}
        templateRows={{
          base: 'auto auto 1fr',
          lg: '1fr',
        }}
        rowGap={4}
        columnGap={6}
      >
        <GridItem colSpan={2}>
          <NavBar />
        </GridItem>
        <Stack hideBelow={'lg'}>
          <GridItem>
            <GenreList />
          </GridItem>
        </Stack>
        <GridItem>
          <GameGrid />
        </GridItem>
      </Grid>
    </Box>
  );
}

export default App;
