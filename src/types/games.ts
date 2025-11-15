import type { TPlatform } from './platforms';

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

export type TFetchGames = {
  count: number;
  next: string | null;
  results: TGame[];
};
