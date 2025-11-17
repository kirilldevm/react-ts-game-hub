import { useGameTrailersQuery } from '@/hooks/use-game-trailers';

type Props = {
  gameId: number;
};
export default function GameTrailer({ gameId }: Props) {
  const { data: trailers, isPending, error } = useGameTrailersQuery(gameId);
  console.log(trailers);

  if (isPending) return null;
  if (error) throw error;

  const first = trailers?.results[0];

  return <video src={first.data[480]} poster={first.preview} controls></video>;
}
