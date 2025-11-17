export * from './games.ts';
export * from './genres.ts';
export * from './platforms.ts';
export * from './trailers.ts';
export * from './screenshots.ts';

export type TFetchData<T> = {
  count: number;
  next: string | null;
  results: T[];
};
