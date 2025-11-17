import { Button, useColorMode } from '@chakra-ui/react';
import { IoMdSunny } from 'react-icons/io';
import { IoMoon } from 'react-icons/io5';

export default function ColorModeSwitch() {
  const { colorMode, toggleColorMode } = useColorMode();
  return (
    <Button size={'md'} onClick={toggleColorMode} aria-label='Toggle theme'>
      {colorMode === 'light' ? <IoMoon /> : <IoMdSunny />}
    </Button>
  );
}
