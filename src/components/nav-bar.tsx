import { HStack, Image, Text } from '@chakra-ui/react';
import logo from '../assets/logo.webp';
import ColorModeSwitch from './ui/color-mode-switch';

export default function NavBar() {
  return (
    <HStack justifyContent={'space-between'} padding={'10px'}>
      <HStack className=''>
        <Image src={logo} boxSize={'60px'} />
        <Text>Game Hub</Text>
      </HStack>
      <ColorModeSwitch />
    </HStack>
  );
}
