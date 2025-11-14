import { Box, Grid, GridItem, HStack, Stack } from '@chakra-ui/react';
import GameGrid from './components/ui/game-grid';
import GenreList from './components/ui/genre-list';
import NavBar from './components/ui/nav-bar';
import PlatformFilter from './components/ui/platform-filter';
import SortFilter from './components/ui/sort-filter';
import SortDirectionFilter from './components/ui/sort-direction-filter';
import GameHeading from './components/ui/game-heading';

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
        <NavBar />

        <Stack hideBelow={'lg'}>
          <GridItem>
            <GenreList />
          </GridItem>
        </Stack>
        <GridItem colSpan={{ base: 2, lg: 1 }}>
          <Stack spacing={5}>
            <GameHeading />
            <HStack spacing={4}>
              <PlatformFilter />
              <SortFilter />
              <SortDirectionFilter />
            </HStack>
            <GameGrid />
          </Stack>
        </GridItem>
      </Grid>
    </Box>
  );
}

export default App;
