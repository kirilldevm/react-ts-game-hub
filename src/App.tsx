import { Box, Grid, GridItem, Stack } from '@chakra-ui/react';
import NavBar from './components/ui/nav-bar';
import GameGrid from './components/ui/game-grid';
import GenreList from './components/ui/genre-list';
import PlatformFilter from './components/ui/platform-filter';

function App() {
  return (
    <Box
      padding={4}
      paddingX={{ base: 2, lg: 6 }}
      maxWidth={'1920'}
      margin={'0 auto'}
    >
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
        columnGap={{ base: 0, lg: 4 }}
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
          <Stack spacing={4}>
            <PlatformFilter />
            <GameGrid />
          </Stack>
        </GridItem>
      </Grid>
    </Box>
  );
}

export default App;
