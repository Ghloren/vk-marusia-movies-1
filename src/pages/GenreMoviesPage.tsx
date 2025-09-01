// pages/GenreMoviesPage.tsx
import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { getMoviesByGenrePaginated } from "../services/movieService"; // Правильный импорт
import { Movie } from "../services/types";
import styles from "../styles/GenreMoviesPage.module.scss";

const GenreMoviesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const genre = searchParams.get("genre");
  const sort = searchParams.get("sort") || "tmdbRating_desc";
  
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState<number>(0);

  useEffect(() => {
    const fetchMovies = async () => {
      if (!genre) return;
      
      try {
        setLoading(true);
        const { movies: moviesData, total } = await getMoviesByGenrePaginated(genre);
        
        setMovies(moviesData);
        setTotalCount(total);
        setError(null);
      } catch (err) {
        setError("Не удалось загрузить фильмы");
        console.error("Ошибка при загрузке фильмов:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [genre, sort]);

  if (!genre) return <div className={styles.error}>Жанр не указан</div>;
  if (loading) return <div className={styles.loading}>Загрузка фильмов...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  return (
    <div className={styles.genreMoviesPage}>
      <div className={styles.container}>
        <div className={styles.header}>
          <Link to="/genres" className={styles.backButton}>
            Назад к жанрам
          </Link>
          <h1 className={styles.title}>Фильмы: {genre}</h1>
          <p className={styles.subtitle}>Найдено фильмов: {totalCount}</p>
        </div>

        <div className={styles.moviesGrid}>
          {movies.map((movie) => (
            <Link
              key={movie.id}
              to={`/movie/${movie.id}`}
              className={styles.movieCard}
            >
              <img
                src={movie.posterUrl || "/placeholder-movie.jpg"}
                alt={movie.title}
                className={styles.poster}
                onError={(e) => {
                  e.currentTarget.src = "/placeholder-movie.jpg";
                }}
              />
              <div className={styles.movieInfo}>
                <h4 className={styles.movieTitle}>{movie.title}</h4>
                <p className={styles.movieYear}>{movie.releaseYear}</p>
                <div className={styles.rating}>
                  ★ {movie.tmdbRating}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {movies.length === 0 && (
          <div className={styles.empty}>
            <p>Нет фильмов в этом жанре</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GenreMoviesPage;
