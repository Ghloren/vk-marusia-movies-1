

import api from "./api";
import { Movie } from "./types";

export interface FavoriteRequestBody {
  id: string;
}

export const getFavorites = async (): Promise<Movie[]> => {
  const response = await api.get("/favorites");
  return response.data;
};

export const addToFavorites = async (movieId: number): Promise<void> => {
  const requestBody: FavoriteRequestBody = {
    id: movieId.toString()
  };
  await api.post("/favorites", requestBody);
};

export const removeFromFavorites = async (movieId: number): Promise<void> => {
  await api.delete(`/favorites/${movieId}`);
};