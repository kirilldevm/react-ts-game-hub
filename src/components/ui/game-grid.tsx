import { useGamesQuery } from '@/hooks';
import { Flex, SimpleGrid, Spinner } from '@chakra-ui/react';
import { useEffect, useMemo } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import ErrorBox from './error-box';
import GameCard from './game-card';
import GameCardContainer from './game-card-container';
import GameCardSkeleton from './game-card-skeleton';

export default function GameGrid() {
  const { data, error, isPending, fetchNextPage, hasNextPage } =
    useGamesQuery();

  const games = useMemo(
    () => data?.pages.flatMap((page) => page.results) || [],
    [data]
  );

  useEffect(() => {
    document.body.style.overflow = isPending ? 'hidden' : 'unset';
  }, [isPending]);

  if (error) return <ErrorBox error={error.message} />;

  const fetchedGamesCount = games?.length || 0;

  return (
    <InfiniteScroll
      dataLength={fetchedGamesCount}
      hasMore={hasNextPage}
      next={fetchNextPage}
      loader={
        <Flex justifyContent={'center'} p={6}>
          <Spinner />
        </Flex>
      }
    >
      <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} spacing={3}>
        {isPending &&
          Array.from({ length: 12 }).map((_, index) => (
            <GameCardContainer key={index}>
              <GameCardSkeleton />
            </GameCardContainer>
          ))}
        {!isPending &&
          games.map((game) => (
            <GameCardContainer key={game.id}>
              <GameCard game={game} />
            </GameCardContainer>
          ))}
      </SimpleGrid>
    </InfiniteScroll>
  );
}
