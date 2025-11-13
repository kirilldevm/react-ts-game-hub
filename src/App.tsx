import { Grid, GridItem, Stack } from '@chakra-ui/react';
import NavBar from './components/nav-bar';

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
          <GridItem area={'aside'} bg='blue'>
            Aside
          </GridItem>
        </Stack>
        <GridItem area={'main'} bg='red'>
          Main
        </GridItem>
      </Grid>
  );
}

export default App;
