import { Badge } from '@chakra-ui/react';

type Props = {
  score: number;
};

export default function CriticScore({ score }: Props) {
  const color = score > 75 ? 'green' : score > 60 ? 'yellow' : 'red';

  return (
    <Badge colorScheme={color} paddingX={2} borderRadius='4px'>
      {score}
    </Badge>
  );
}
