import { Image, type ImageProps } from '@chakra-ui/react';
import meh from '@/assets/meh.webp';
import thumbsUp from '@/assets/thumbs-up.webp';
import bullsEye from '@/assets/bulls-eye.webp';

type Props = {
  rating: number;
};

const emojiMap: { [key: number]: ImageProps } = {
  3: { src: meh, alt: 'Meh', boxSize: '25px' },
  4: { src: thumbsUp, alt: 'Wow', boxSize: '25px' },
  5: { src: bullsEye, alt: 'Cool', boxSize: '35px' },
};

export default function Emoji({ rating }: Props) {
  return (
    <Image {...emojiMap[rating]} display={'inline-block'} marginLeft={2} />
  );
}
