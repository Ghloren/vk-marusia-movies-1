

import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";
import { logout } from "../store/userSlice";
import { useNavigate } from "react-router-dom";
import { Movie } from "../services/types";
import { getFavorites, removeFromFavorites } from "../services/favoritesService";
import { removeFavorite } from "../store/userSlice";
import styles from "../styles/AccountPage.module.scss";
import heart from "../assets/svg/heart.svg";
import icon_user from "../assets/svg/icon_user.svg";
import icon_mail from "../assets/svg/icon_mail.svg";
import close_svg from "../assets/svg/close_svg.svg";

const AccountPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"favorites" | "settings">(
    "favorites"
  );
  const [favoriteMovies, setFavoriteMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const { user } = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      setError(null);
      const movies = await getFavorites();
      setFavoriteMovies(movies);
    } catch (err) {
      setError("Не удалось загрузить избранные фильмы");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (movieId: number) => {
    try {
      await removeFromFavorites(movieId);
      dispatch(removeFavorite(movieId));
      setFavoriteMovies(prev => prev.filter(movie => movie.id !== movieId));
    } catch (err) {
      console.error("Ошибка при удалении из избранного:", err);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  useEffect(() => {
    if (activeTab === "favorites") {
      fetchFavorites();
    }
  }, [activeTab]);

  return (
    <div className={styles.accountPage}>
      <h2 className={styles.title}>Мой аккаунт</h2>
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${
            activeTab === "favorites" ? styles.active : ""
          }`}
          onClick={() => setActiveTab("favorites")}
        >
          <img src={heart} alt="Избранное" />
          Избранные фильмы
        </button>
        <button
          className={`${styles.tab} ${
            activeTab === "settings" ? styles.active : ""
          }`}
          onClick={() => setActiveTab("settings")}
        >
          <img src={icon_user} alt="Настройки" />
          Настройки аккаунта
        </button>
      </div>

      <div className={styles.content}>
        {activeTab === "favorites" ? (
          <div className={styles.favorites}>
            {loading && <div className={styles.loading}>Загрузка...</div>}
            {error && <div className={styles.error}>{error}</div>}
            
            {!loading && !error && favoriteMovies.length === 0 && (
              <div className={styles.emptyState}>
                <img src={heart} alt="Нет избранных" />
                <p>У вас пока нет избранных фильмов</p>
              </div>
            )}

            <div className={styles.favoritesGrid}>
              {favoriteMovies.map((movie) => (
                <div key={movie.id} className={styles.favoriteCard}>
                  <button
                    className={styles.removeButton}
                    onClick={() => handleRemoveFavorite(movie.id)}
                    aria-label="Удалить из избранного"
                  >
                    <img src={close_svg} alt="Удалить" />
                  </button>
                  <img
                    src={movie.posterUrl || "/placeholder-movie.jpg"}
                    alt={movie.title}
                    className={styles.favoritePoster}
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className={styles.settings}>
            {/* Блок с именем и фамилией */}
            <div className={styles.infoBlock}>
              <div className={styles.avatar}>
                {user?.name?.[0]?.toUpperCase() || ""}
                {user?.surname?.[0]?.toUpperCase() || ""}
              </div>
              <div className={styles.textContainer}>
                <div className={styles.label}>Имя Фамилия</div>
                <div className={styles.value}>
                  {user?.name || "Не указано"} {user?.surname || "Не указано"}
                </div>
              </div>
            </div>

            {/* Блок с почтой */}
            <div className={styles.infoBlock}>
              <div className={styles.iconWrapper}>
                <img src={icon_mail} alt="Почта" className={styles.icon} />
              </div>
              <div className={styles.textContainer}>
                <div className={styles.label}>Электронная почта</div>
                <div className={styles.value}>
                  {user?.email || "Не указано"}
                </div>
              </div>
            </div>

            <button className={styles.logoutButton} onClick={handleLogout}>
              Выйти из аккаунта
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountPage;