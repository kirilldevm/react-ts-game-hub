import { Box } from '@chakra-ui/react';

type Props = {
  children: React.ReactNode;
};
export default function GameCardContainer({ children }: Props) {
  return (
    <Box minW='200px' maxW='auto' overflow={'hidden'} borderRadius={10}>
      {children}
    </Box>
  );
}
