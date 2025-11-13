import { Box } from '@chakra-ui/react';

type Props = {
  children: React.ReactNode;
};
export default function GameCardContainer({ children }: Props) {
  return (
    <Box minW='300px' maxW='400px' overflow={'hidden'} borderRadius={10}>
      {children}
    </Box>
  );
}
