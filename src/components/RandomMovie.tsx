
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { RootState } from "../store/store";
import { addFavorite, removeFavorite } from "../store/userSlice";
import { Movie } from "../services/types";
import api from "../services/api";
import { addToFavorites, removeFromFavorites } from "../services/favoritesService";
import TrailerModal from "./TrailerModal";
import styles from "../styles/RandomMovie.module.scss";
import star from "../assets/svg/star.svg";
import heart from "../assets/svg/heart.svg";
import reload from "../assets/svg/reload.svg";

const RandomMovie: React.FC = () => {
  const [randomMovie, setRandomMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isFavoriteLoading, setIsFavoriteLoading] = useState<boolean>(false);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state: RootState) => state.user);

  const isFavorite = user?.favorites?.includes(randomMovie?.id || 0);

  const fetchRandomMovie = async () => {
    try {
      setLoading(true);
      const response = await api.get("/movie/random");
      setRandomMovie(response.data);
      setError(null);
    } catch (err) {
      setError("Не удалось загрузить случайный фильм");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteToggle = async () => {
    if (!randomMovie) return;
    
    if (!isAuthenticated) {
      alert("Для добавления в избранное необходимо войти в аккаунт");
      return;
    }
    
    setIsFavoriteLoading(true);
    try {
      if (isFavorite) {
        await removeFromFavorites(randomMovie.id);
        dispatch(removeFavorite(randomMovie.id));
      } else {
        await addToFavorites(randomMovie.id);
        dispatch(addFavorite(randomMovie.id));
      }
    } catch (err) {
      console.error("Ошибка при изменении избранного:", err);
      alert("Произошла ошибка при изменении избранного");
    } finally {
      setIsFavoriteLoading(false);
    }
  };

  const handleTrailerClick = () => {
    if (randomMovie?.trailerUrl) {
      setIsTrailerOpen(true);
    } else {
      alert("Трейлер недоступен");
    }
  };

  const handleAboutMovie = () => {
    if (randomMovie) {
      navigate(`/movie/${randomMovie.id}`);
    }
  };

  useEffect(() => {
    fetchRandomMovie();
  }, []);

  if (loading) return <div className={styles.loading}>Загрузка...</div>;
  if (error) return <div className={styles.error}>{error}</div>;
  if (!randomMovie) return null;

  return (
    <div className={styles.randomMovie}>
      <div className={styles.movieCard}>
        <div className={styles.movieInfo}>
          <div className={styles.metaData}>
            <span className={`${styles.metaItem} ${styles["metaItem--one"]}`}>
              <img src={star} alt="star" />{" "}
              <span className={styles.starNumber}>
                {randomMovie.tmdbRating}
              </span>
            </span>
            <span className={styles.metaItem}>{randomMovie.releaseYear}</span>
            <span className={styles.metaItem}>
              {randomMovie.genres?.join(", ") || "Не указано"}
            </span>
            <span className={styles.metaItem}>{randomMovie.runtime} мин</span>
          </div>

          <h3 className={styles.title}>{randomMovie.title}</h3>
          <p className={styles.plot}>{randomMovie.plot}</p>

          <div className={styles.buttons}>
            <button className={styles.button} onClick={handleTrailerClick}>
              Трейлер
            </button>
            <button className={styles.button} onClick={handleAboutMovie}>
              О фильме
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
            <button onClick={fetchRandomMovie} className={styles.button_version}>
              <img className={styles.button_img} src={reload} alt="reload" />
            </button>
          </div>
        </div>

        <img
          src={randomMovie.posterUrl || "/placeholder-movie.jpg"}
          alt={randomMovie.title}
          className={styles.poster}
        />
      </div>

      {isTrailerOpen && randomMovie?.trailerUrl && (
        <TrailerModal
          trailerUrl={randomMovie.trailerUrl}
          movieTitle={randomMovie.title}
          onClose={() => setIsTrailerOpen(false)}
        />
      )}
    </div>
  );
};

export default RandomMovie;