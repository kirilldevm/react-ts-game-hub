import NavBar from '@/components/nav-bar';
import { Box } from '@chakra-ui/react';
import { Outlet } from 'react-router';

export default function AppLayout() {
  return (
    <Box
      padding={4}
      paddingX={{ base: 2, lg: 6 }}
      maxWidth={'1920'}
      margin={'0 auto'}
    >
      <NavBar />
      <Outlet />
    </Box>
  );
}
