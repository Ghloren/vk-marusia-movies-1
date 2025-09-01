import React from "react";
import { Movie } from "../services/types";
import styles from "../styles/SearchDropdown.module.scss";
import star from "../assets/svg/star.svg";

interface SearchDropdownProps {
  movies: Movie[];
  isLoading: boolean;
  onSelectMovie: (movie: Movie) => void;
  onClose: () => void;
}

const SearchDropdown: React.FC<SearchDropdownProps> = ({
  movies,
  isLoading,
  onSelectMovie,
  onClose
}) => {
  if (isLoading) {
    return (
      <div className={styles.dropdown}>
        <div className={styles.loading}>Поиск...</div>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className={styles.dropdown}>
        <div className={styles.noResults}>Фильмы не найдены</div>
      </div>
    );
  }

  return (
    <div className={styles.dropdown}>
      {movies.map((movie) => (
        <div
          key={movie.id}
          className={styles.searchItem}
          onClick={() => onSelectMovie(movie)}
        >
          <img
            src={movie.posterUrl || "/placeholder-movie.jpg"}
            alt={movie.title}
            className={styles.itemPoster}
            onError={(e) => {
              e.currentTarget.src = "/placeholder-movie.jpg";
            }}
          />
          
          <div className={styles.itemInfo}>
            <div className={styles.metaRow}>
              <span className={styles.rating}>
                <img src={star} alt="Рейтинг" className={styles.starIcon} />
                {movie.tmdbRating || "N/A"}
              </span>
              <span className={styles.year}>{movie.releaseYear}</span>
              <span className={styles.genres}>
                {movie.genres?.slice(0, 3).join(", ") || "Не указано"}
              </span>
              <span className={styles.runtime}>
                {movie.runtime ? `${movie.runtime} мин` : ""}
              </span>
            </div>
            
            <h4 className={styles.itemTitle}>{movie.title}</h4>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SearchDropdown;