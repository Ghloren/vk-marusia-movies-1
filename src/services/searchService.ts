import api from "./api";
import { Movie } from "./types";

export const searchMovies = async (query: string): Promise<Movie[]> => {
  if (!query.trim()) return [];
  
  try {
    const response = await api.get("/movie");
    const allMovies = Array.isArray(response.data) ? response.data : [];
    

    const filteredMovies = allMovies.filter(movie =>
      movie.title?.toLowerCase().includes(query.toLowerCase())
    );
    
    return filteredMovies.slice(0, 10);
    
  } catch (error) {
    console.error("Error searching movies:", error);
    return [];
  }
};