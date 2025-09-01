

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { getMoviesByGenre } from "../services/movieService";
import styles from "../styles/GenresPage.module.scss";

interface GenreWithPoster {
  id: number;
  name: string;
  posterUrl: string | null; // Может быть null если нет фильмов
  movieCount: number;
  hasMovies: boolean; // Флаг есть ли фильмы в жанре
}

const GenresPage: React.FC = () => {
  const [genresWithPosters, setGenresWithPosters] = useState<GenreWithPoster[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGenresWithPosters = async () => {
      try {
        setLoading(true);
        
        // Получаем список жанров
        const genresResponse = await api.get<string[]>("/movie/genres");
        const genres = genresResponse.data;

        // Для каждого жанра получаем самый популярный фильм
        const genresData: GenreWithPoster[] = await Promise.all(
          genres.map(async (genre, index) => {
            try {
              const { movies, total } = await getMoviesByGenre(genre);
              
              const hasMovies = total > 0;
              
              return {
                id: index + 1,
                name: genre,
                posterUrl: hasMovies && movies.length > 0 ? movies[0].posterUrl : null,
                movieCount: total,
                hasMovies: hasMovies
              };
            } catch (err) {
              console.error(`Error processing genre ${genre}:`, err);
              return {
                id: index + 1,
                name: genre,
                posterUrl: null,
                movieCount: 0,
                hasMovies: false
              };
            }
          })
        );

        setGenresWithPosters(genresData);
        setError(null);
        
      } catch (err) {
        setError("Не удалось загрузить жанры");
        console.error("Ошибка при загрузке жанров:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchGenresWithPosters();
  }, []);

  if (loading) return <div className={styles.loading}>Загрузка жанров...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  return (
    <div className={styles.genresPage}>
      <div className={styles.container}>
        <h1 className={styles.title}>Жанры</h1>
        
        <div className={styles.genresGrid}>
          {genresWithPosters.map((genre) => (
            <Link
              key={genre.id}
              to={genre.hasMovies ? `/movies?genre=${encodeURIComponent(genre.name)}&sort=tmdbRating_desc` : "#"}
              className={`${styles.genreCard} ${!genre.hasMovies ? styles.genreEmpty : ''}`}
              onClick={(e) => {
                if (!genre.hasMovies) {
                  e.preventDefault();
                }
              }}
            >
              <div className={styles.genreImageContainer}>
                {genre.posterUrl ? (
                  <>
                    <img
                      src={genre.posterUrl}
                      alt={genre.name}
                      className={styles.genreImage}
                      onError={(e) => {
                        e.currentTarget.src = "/placeholder-movie.jpg";
                      }}
                    />
                    <div className={styles.genreOverlay} />
                  </>
                ) : (
                  <div className={styles.genrePlaceholder}>
                    <span className={styles.placeholderText}>Нет фильмов</span>
                  </div>
                )}
                {genre.movieCount > 0 && (
                  <div className={styles.movieCountBadge}>
                    {genre.movieCount} фильмов
                  </div>
                )}
              </div>
              <div className={styles.genreContent}>
                <h3 className={styles.genreName}>{genre.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GenresPage;