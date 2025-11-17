import { useGameTrailersQuery } from '@/hooks';

type Props = {
  gameId: number;
};
export default function GameTrailer({ gameId }: Props) {
  const { data: trailers, isPending, error } = useGameTrailersQuery(gameId);

  if (isPending) return null;
  if (error) throw error;

  const first = trailers?.results[0];

  return first ? (
    <video src={first.data[480]} poster={first.preview} controls></video>
  ) : null;
}
