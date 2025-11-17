import { getCroppedImageUrl } from '@/services/img-url';
import type { TGame } from '@/types';
import { Card, CardBody, Heading, HStack, Image } from '@chakra-ui/react';
import CriticScore from './critic-score';
import Emoji from './emoji';
import PlatformIconList from './platform-icon-list';
import { Link } from 'react-router';
import { API } from '@/configs';

type Props = {
  game: TGame;
};

export default function GameCard({ game }: Props) {
  return (
    <Card width='100%'>
      <Image
        src={getCroppedImageUrl(game.background_image)}
        alt={game.name}
        maxHeight='250px'
      />
      <CardBody>
        <div>
          <Heading
            size='lg'
            display={'inline-block'}
            _hover={{ textDecoration: 'underline' }}
          >
            <Link to={`${API.GAMES}/${game.slug}`}>
              {game.name}
              <span>
                <Emoji rating={game.rating_top} />
              </span>
            </Link>
          </Heading>
        </div>

        <HStack justifyContent='space-between' alignItems={'center'}>
          {game.parent_platforms && (
            <PlatformIconList
              platforms={game.parent_platforms.map((p) => p.platform)}
            />
          )}
          <CriticScore score={game.metacritic} />
        </HStack>
      </CardBody>
    </Card>
  );
}
