import { create } from 'zustand';

type GameQuery = {
  genre?: string;
  platform?: string;
  sort?: string;
  sort_direction?: string;
  search?: string;
};

type GameQueryStore = {
  gameQuery: GameQuery;
  setGenre: (genre: string) => void;
  setPlatform: (platform: string) => void;
  setSort: (sort: string) => void;
  setSearch: (search: string) => void;
  setSortDirection: (sortDirection: string) => void;
};

export const useGameQueries = create<GameQueryStore>((set) => ({
  gameQuery: {} as GameQuery,
  setGenre: (genre: string) =>
    set((state) => ({ gameQuery: { ...state.gameQuery, genre } })),
  setPlatform: (platform: string) =>
    set((state) => ({ gameQuery: { ...state.gameQuery, platform } })),
  setSort: (sort: string) =>
    set((state) => ({ gameQuery: { ...state.gameQuery, sort } })),
  setSearch: (search: string) => set({ gameQuery: { search } }),
  setSortDirection: (sortDirection: string) =>
    set({ gameQuery: { sort_direction: sortDirection } }),
}));
