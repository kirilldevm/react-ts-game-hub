import { GridItem } from '@chakra-ui/react';
import { useParams } from 'react-router';

export default function GameDetailPage() {
  const { id } = useParams();

  return <GridItem colSpan={2}>Game Page {id}</GridItem>;
}
