import { PAGES } from '@/configs';
import { Flex, Image } from '@chakra-ui/react';
import { Link } from 'react-router';
import ColorModeSwitch from './ui/color-mode-switch';
import SearchInput from './ui/search-input';
import logo from '/logo.webp';

export default function NavBar() {
  return (
    <Flex alignItems={'center'} gap={4}>
      <Link to={PAGES.HOME}>
        <Image src={logo} boxSize={'60px'} objectFit={'cover'} />
      </Link>
      <SearchInput />
      <ColorModeSwitch />
    </Flex>
  );
}
