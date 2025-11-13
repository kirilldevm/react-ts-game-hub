import type { TGame } from '@/types';
import { Card, CardBody, Heading, Image } from '@chakra-ui/react';

type Props = {
  game: TGame;
};

export default function GameCard({ game }: Props) {
  return (
    <Card borderRadius={10} overflow='hidden'>
      <Image
        src={game.background_image}
        alt={game.name}
        // objectFit='cover'
        height='200px'
      />
      <CardBody>
        <Heading size='lg'>{game.name}</Heading>
      </CardBody>
    </Card>
  );
}
