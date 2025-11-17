import { Box } from '@chakra-ui/react';

type Props = {
  children: React.ReactNode;
};
export default function GameCardContainer({ children }: Props) {
  return (
    <Box
      width='100%'
      overflow={'hidden'}
      _hover={{ transform: 'scale(1.03)', transition: 'all 0.2s ease-in-out' }}
      borderRadius={10}
      display='flex'
      shadow={'md'}
    >
      {children}
    </Box>
  );
}
