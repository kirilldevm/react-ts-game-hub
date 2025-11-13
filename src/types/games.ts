export type TGame = {
  id: number;
  name: string;
  released: string;
  background_image: string;
  metacritic: number;
  rating: number;
  rating_top: number;
  genres: { name: string }[];
  parent_platforms: { platform: TPlatform }[];
};

export type TPlatform = {
  id: number;
  name: string;
  slug: string;
};

export type TFetchGames = {
  count: number;
  results: TGame[];
};
