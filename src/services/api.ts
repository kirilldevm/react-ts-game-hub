import axios from 'axios';

const VITE_RAWG_KEY = import.meta.env.VITE_RAWG_KEY as string | undefined;

export const api = axios.create({
  baseURL: 'https://api.rawg.io/api',
  params: {
    key: VITE_RAWG_KEY,
  },
});
