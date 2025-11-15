import logo from '/logo.webp';
import { GridItem, Image } from '@chakra-ui/react';
import ColorModeSwitch from './ui/color-mode-switch';
import SearchInput from './ui/search-input';

export default function NavBar() {
  return (
    <>
      <GridItem>
        <Image src={logo} boxSize={'60px'} />
      </GridItem>
      <GridItem alignItems={'center'} display={'flex'} gap={4}>
        <SearchInput />
        <ColorModeSwitch />
      </GridItem>
    </>
  );
}
