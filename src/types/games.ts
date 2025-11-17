import type { TPlatform } from './platforms';

export type TGame = {
  id: number;
  name: string;
  released: string;
  background_image: string;
  metacritic: number;
  description_raw: string;
  publishers: { id: number; name: string }[];
  slug: string;
  rating: number;
  rating_top: number;
  genres: { name: string }[];
  parent_platforms: { platform: TPlatform }[];
};
