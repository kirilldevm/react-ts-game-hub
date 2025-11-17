import CriticScore from '@/components/ui/critic-score';
import DefinitionItem from '@/components/ui/definition-item';
import type { TGame } from '@/types';
import { SimpleGrid, Text } from '@chakra-ui/react';

type Props = { game: TGame };

export default function GameAttributes({ game }: Props) {
  return (
    <SimpleGrid columns={2} spacing={5} as={'dl'}>
      <DefinitionItem term='Platforms'>
        {game.parent_platforms?.map(({ platform }) => (
          <Text key={platform.id}>{platform.name}</Text>
        ))}
      </DefinitionItem>
      <DefinitionItem term='Genres'>
        {game.genres.map((g) => (
          <Text key={g.name}>{g.name}</Text>
        ))}
      </DefinitionItem>
      <DefinitionItem term='Metascore'>
        <CriticScore score={game.metacritic} />
      </DefinitionItem>
      <DefinitionItem term='Publishers'>
        {game.publishers?.map((p) => (
          <Text key={p.id}>{p.name}</Text>
        ))}
      </DefinitionItem>
    </SimpleGrid>
  );
}
