

import React, { useState, useEffect } from "react";
import { Movie } from "../services/types";
import api from "../services/api";
import { Link } from "react-router-dom";
import styles from "../styles/TopMovies.module.scss";

const TopMovies: React.FC = () => {
  const [topMovies, setTopMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTopMovies = async () => {
      try {
        setLoading(true);
        const response = await api.get("/movie/top10");
        setTopMovies(response.data);
        setError(null);
      } catch (err) {
        setError("Не удалось загрузить топ фильмов");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTopMovies();
  }, []);

  if (loading)
    return <div className={styles.loading}>Загрузка топ фильмов...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  return (
    <div className={styles.topMovies}>
      <h2>Топ-10 фильмов</h2>
      <div className={styles.moviesGrid}>
        {topMovies.map((movie, index) => (
          <Link
            to={`/movie/${movie.id}`}
            key={movie.id}
            className={styles.movieCard}
          >
            <div className={styles.movieNumber}>{index + 1}</div>
            <img
              src={movie.posterUrl || "/placeholder-movie.jpg"}
              alt={movie.title}
              className={styles.poster}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TopMovies;