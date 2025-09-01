

export interface Movie {
  id: number;
  title: string;
  originalTitle: string;
  language: string;
  releaseYear: number;
  releaseDate: string;
  genres: string[];
  plot: string;
  runtime: number;
  budget: string;
  revenue: string;
  homepage: string;
  status: string;
  posterUrl: string;
  backdropUrl: string;
  trailerUrl: string;
  trailerYoutubeId: string;
  tmdbRating: number;
  searchL: string;
  keywords: string[];
  countriesOfOrigin: string[];
  languages: string[];
  cast: string[];
  director: string;
  production: string;
  awardsSummary: string;
}

// Интерфейсы для авторизации
export interface AuthInfo {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name?: string;
  surname?: string;
}

export interface User {
  name?: string; 
  surname?: string;
  email: string;
  favorites: number[]; 
}

// Интерфейсы для ответов API
export interface ApiResponse {
  code: number;
  type: string;
  message: string;
}

export interface SuccessfulResult {
  result: boolean;
}

export interface ErrorResponse {
  error: string;
}

