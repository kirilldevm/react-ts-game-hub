import { Button, Flex, Image } from '@chakra-ui/react';
import { useNavigate } from 'react-router';
import ColorModeSwitch from './ui/color-mode-switch';
import SearchInput from './ui/search-input';
import logo from '/logo.webp';

export default function NavBar() {
  const navigate = useNavigate();
  return (
    <Flex alignItems={'center'} gap={4}>
      <Button
        onClick={() => navigate('/')}
        variant={'unstyled'}
        boxSize={'60px'}
      >
        <Image src={logo} />
      </Button>
      <SearchInput />
      <ColorModeSwitch />
    </Flex>
  );
}
