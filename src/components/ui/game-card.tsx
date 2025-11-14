import { getCroppedImageUrl } from '@/services/img-url';
import type { TGame } from '@/types';
import { Card, CardBody, Heading, HStack, Image } from '@chakra-ui/react';
import CriticScore from './critic-score';
import PlatformIconList from './platform-icon-list';

type Props = {
  game: TGame;
};

export default function GameCard({ game }: Props) {
  return (
    <Card>
      <Image src={getCroppedImageUrl(game.background_image)} alt={game.name} />
      <CardBody>
        <Heading size='lg'>{game.name}</Heading>

        <HStack justifyContent='space-between' alignItems={'center'}>
          <PlatformIconList
            platforms={game.parent_platforms.map((p) => p.platform)}
          />
          <CriticScore score={game.metacritic} />
        </HStack>
      </CardBody>
    </Card>
  );
}
