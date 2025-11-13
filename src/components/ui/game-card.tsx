import type { TGame } from '@/types';
import { Card, CardBody, Heading, HStack, Image } from '@chakra-ui/react';
import PlatformIconList from './platform-icon-list';
import CriticScore from './critic-score';
import { getCroppedImageUrl } from '@/services/img-url';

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
