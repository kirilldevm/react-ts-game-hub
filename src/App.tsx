import { Box, Grid } from '@chakra-ui/react';
import GameBox from './components/game-box';
import GenreList from './components/genre-list';
import NavBar from './components/nav-bar';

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

        <GenreList />

        <GameBox />
      </Grid>
    </Box>
  );
}

export default App;
