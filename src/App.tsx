import { Box, Grid, GridItem, Stack } from '@chakra-ui/react';
import NavBar from './components/nav-bar';
import GameGrid from './components/game-grid';

function App() {
  return (
    <Box paddingX={2} paddingY={4} maxWidth={'1280px'} margin={'0 auto'}>
      <Grid
        templateAreas={{
          base: `'nav' 'main'`,
          lg: `'nav nav' 'aside main'`,
        }}
      >
        <GridItem area={'nav'}>
          <NavBar />
        </GridItem>
        <Stack hideBelow={'lg'}>
          <GridItem area={'aside'} bg='blue' maxW={'200px'}>
            Aside
          </GridItem>
        </Stack>
        <GridItem area={'main'}>
          <GameGrid />
        </GridItem>
      </Grid>
    </Box>
  );
}

export default App;
