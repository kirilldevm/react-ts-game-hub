import { Box } from '@chakra-ui/react';
type Props = {
  error: string;
};

export default function ErrorBox({ error }: Props) {
  return (
    <Box bg='tomato' w='100%' p={4} color='white' borderRadius='4px'>
      {error}
    </Box>
  );
}
