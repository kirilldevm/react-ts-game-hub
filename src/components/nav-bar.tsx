import { Button, GridItem, Image } from '@chakra-ui/react';
import { useNavigate } from 'react-router';
import ColorModeSwitch from './ui/color-mode-switch';
import SearchInput from './ui/search-input';
import logo from '/logo.webp';

export default function NavBar() {
  const navigate = useNavigate();
  return (
    <>
      <GridItem>
        <Button
          onClick={() => navigate('/')}
          variant={'unstyled'}
          boxSize={'60px'}
        >
          <Image src={logo} />
        </Button>
      </GridItem>
      <GridItem alignItems={'center'} display={'flex'} gap={4}>
        <SearchInput />
        <ColorModeSwitch />
      </GridItem>
    </>
  );
}
