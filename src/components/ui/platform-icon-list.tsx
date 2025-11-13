import { PLATFORMS_ICONS } from '@/consts/platforms';
import type { TPlatform } from '@/types';
import { HStack, Icon } from '@chakra-ui/react';

type Props = {
  platforms: TPlatform[];
};

export default function PlatformIconList({ platforms }: Props) {
  return (
    <HStack spacing={2} marginY={2}>
      {platforms.map((platform) => (
        <Icon
          color='gray.500'
          boxSize={5}
          key={platform.id}
          as={PLATFORMS_ICONS[platform.slug]}
        />
      ))}
    </HStack>
  );
}
