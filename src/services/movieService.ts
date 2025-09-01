

import api from "./api";
import { Movie } from "./types";

export interface MoviesResponse {
  movies: Movie[];
  total: number;
}

let allMoviesCache: Movie[] | null = null;

export const getAllMovies = async (): Promise<Movie[]> => {
  if (allMoviesCache) return allMoviesCache;
  
  try {
    const response = await api.get("/movie");
    allMoviesCache = Array.isArray(response.data) ? response.data : [];
    return allMoviesCache;
  } catch (error) {
    console.error("Error fetching all movies:", error);
    return [];
  }
};

export const getMoviesByGenre = async (genre: string): Promise<MoviesResponse> => {
  try {
    const allMovies = await getAllMovies();
    
    const filteredMovies = allMovies.filter((movie: Movie) => 
      movie.genres && movie.genres.includes(genre)
    );
    

    if (filteredMovies.length === 0) {
      return {
        movies: [],
        total: 0
      };
    }
    

    const sortedMovies = [...filteredMovies].sort((a: Movie, b: Movie) => 
      (b.tmdbRating || 0) - (a.tmdbRating || 0)
    );
    
    return {
      movies: sortedMovies.slice(0, 1),
      total: filteredMovies.length
    };
    
  } catch (error) {
    console.error(`Error fetching movies for genre ${genre}:`, error);
    return { movies: [], total: 0 };
  }
};

export const getMoviesByGenrePaginated = async (
  genre: string, 
  page: number = 1, 
  limit: number = 100
): Promise<MoviesResponse> => {
  try {
    const allMovies = await getAllMovies();
    
    const filteredMovies = allMovies.filter((movie: Movie) => 
      movie.genres && movie.genres.includes(genre)
    );
    

    const sortedMovies = [...filteredMovies].sort((a: Movie, b: Movie) => 
      (b.tmdbRating || 0) - (a.tmdbRating || 0)
    );
    

    const startIndex = (page - 1) * limit;
    const paginatedMovies = sortedMovies.slice(startIndex, startIndex + limit);
    
    return {
      movies: paginatedMovies,
      total: filteredMovies.length
    };
    
  } catch (error) {
    console.error(`Error fetching paginated movies for genre ${genre}:`, error);
    return { movies: [], total: 0 };
  }
};

export const clearMoviesCache = (): void => {
  allMoviesCache = null;
};