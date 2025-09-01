

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";
import { addFavorite, removeFavorite } from "../store/userSlice";
import { Movie } from "../services/types";
import api from "../services/api";
import { addToFavorites, removeFromFavorites } from "../services/favoritesService";
import TrailerModal from "../components/TrailerModal";
import styles from "../styles/MoviePage.module.scss";
import star from "../assets/svg/star.svg";
import heart from "../assets/svg/heart.svg";

const MoviePage: React.FC = () => {
  const { movieId } = useParams<{ movieId: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isFavoriteLoading, setIsFavoriteLoading] = useState<boolean>(false);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state: RootState) => state.user);

  const isFavorite = user?.favorites?.includes(movie?.id || 0);

  useEffect(() => {
    const fetchMovie = async () => {
      if (!movieId) return;
      
      try {
        setLoading(true);
        const response = await api.get(`/movie/${movieId}`);
        setMovie(response.data);
        setError(null);
      } catch (err) {
        setError("Не удалось загрузить информацию о фильме");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [movieId]);

  const handleFavoriteToggle = async () => {
    if (!movie) return;
    
    if (!isAuthenticated) {
      alert("Для добавления в избранное необходимо войти в аккаунт");
      return;
    }
    
    setIsFavoriteLoading(true);
    try {
      if (isFavorite) {
        await removeFromFavorites(movie.id);
        dispatch(removeFavorite(movie.id));
      } else {
        await addToFavorites(movie.id);
        dispatch(addFavorite(movie.id));
      }
    } catch (err) {
      console.error("Ошибка при изменении избранного:", err);
      alert("Произошла ошибка при изменении избранного");
    } finally {
      setIsFavoriteLoading(false);
    }
  };

  const handleTrailerClick = () => {
    if (movie?.trailerUrl) {
      setIsTrailerOpen(true);
    } else {
      alert("Трейлер недоступен");
    }
  };

  if (loading) return <div className={styles.loading}>Загрузка...</div>;
  if (error) return <div className={styles.error}>{error}</div>;
  if (!movie) return <div className={styles.error}>Фильм не найден</div>;

  return (
    <div className={styles.moviePage}>
      <div className={styles.movieContainer}>
        <div className={styles.movieCard}>
          <div className={styles.movieInfo}>
            <div className={styles.metaData}>
              <span className={`${styles.metaItem} ${styles["metaItem--one"]}`}>
                <img src={star} alt="star" />{" "}
                <span className={styles.starNumber}>
                  {movie.tmdbRating}
                </span>
              </span>
              <span className={styles.metaItem}>{movie.releaseYear}</span>
              <span className={styles.metaItem}>
                {movie.genres?.join(", ") || "Не указано"}
              </span>
              <span className={styles.metaItem}>{movie.runtime} мин</span>
            </div>

            <h1 className={styles.title}>{movie.title}</h1>
            <p className={styles.plot}>{movie.plot}</p>

            <div className={styles.buttons}>
              <button className={styles.button} onClick={handleTrailerClick}>
                Трейлер
              </button>
              <button 
                className={`${styles.button_version} ${isFavorite ? styles.favoriteActive : ''}`}
                onClick={handleFavoriteToggle}
                disabled={!isAuthenticated || isFavoriteLoading}
              >
                <img 
                  className={styles.button_img} 
                  src={heart} 
                  alt={isFavorite ? "Удалить из избранного" : "Добавить в избранное"} 
                />
              </button>
            </div>
          </div>

          <img
            src={movie.posterUrl || "/placeholder-movie.jpg"}
            alt={movie.title}
            className={styles.poster}
          />
        </div>

        <div className={styles.aboutSection}>
          <h2 className={styles.sectionTitle}>О фильме</h2>
          
          <div className={styles.infoGrid}>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Язык оригинала:</span>
              <span className={styles.infoValue}>{movie.language || "Не указано"}</span>
            </div>
            
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Бюджет:</span>
              <span className={styles.infoValue}>{movie.budget || "Не указано"}</span>
            </div>
            
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Выручка:</span>
              <span className={styles.infoValue}>{movie.revenue || "Не указано"}</span>
            </div>
            
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Режиссёр:</span>
              <span className={styles.infoValue}>{movie.director || "Не указано"}</span>
            </div>
            
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Продакшен:</span>
              <span className={styles.infoValue}>{movie.production || "Не указано"}</span>
            </div>
            
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Награды:</span>
              <span className={styles.infoValue}>{movie.awardsSummary || "Не указано"}</span>
            </div>
          </div>
        </div>
      </div>

      {isTrailerOpen && movie?.trailerUrl && (
        <TrailerModal
          trailerUrl={movie.trailerUrl}
          movieTitle={movie.title}
          onClose={() => setIsTrailerOpen(false)}
        />
      )}
    </div>
  );
};

export default MoviePage;