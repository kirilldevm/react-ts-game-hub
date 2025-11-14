export type TPlatform = {
  id: number;
  name: string;
  slug: string;
};

export type TFetchPlatforms = {
  count: number;
  results: TPlatform[];
};
