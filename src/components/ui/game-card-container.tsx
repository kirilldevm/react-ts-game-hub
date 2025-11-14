import { Box } from '@chakra-ui/react';

type Props = {
  children: React.ReactNode;
};
export default function GameCardContainer({ children }: Props) {
  return (
    <Box
      width='100%'
      overflow={'hidden'}
      borderRadius={10}
      display='flex'
      shadow={'md'}
    >
      {children}
    </Box>
  );
}
