import NavBar from '@/components/nav-bar';
import { Box, Grid } from '@chakra-ui/react';
import { Outlet } from 'react-router';

export default function AppLayout() {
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
        <Outlet />
      </Grid>
    </Box>
  );
}
