import { Grid, GridItem, Stack } from '@chakra-ui/react';
import NavBar from './components/nav-bar';
import GameGrid from './components/game-grid';

function App() {
  return (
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
  );
}

export default App;
