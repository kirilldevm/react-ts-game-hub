export type TGame = {
  id: number;
  name: string;
  released: string;
  background_image: string;
  metacritic: number;
  rating: number;
  rating_top: number;
  genres: { name: string }[];
  platforms: { platform: { name: string } }[];
};

export type TFetchGames = {
  count: number;
  results: TGame[];
};
