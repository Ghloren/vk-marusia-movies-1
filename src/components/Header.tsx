

import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../store/store";
import { searchMovies } from "../services/searchService";
import { Movie } from "../services/types";
import AuthModal from "./AuthModal";
import SearchDropdown from "./SearchDropdown";
import styles from "../styles/Header.module.scss";
import marusia_logo from "../assets/svg/marusia_logo.svg";
import search_icon from "../assets/svg/search_icon.svg";

const Header: React.FC = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  
  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.user
  );
  const navigate = useNavigate();
  const searchRef = useRef<HTMLDivElement>(null);

  const handleSearch = async (query: string) => {
    if (query.trim().length < 2) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    try {
      const results = await searchMovies(query);
      setSearchResults(results);
    } catch (error) {
      console.error("Search error:", error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    setShowDropdown(true);
    handleSearch(query);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setShowDropdown(false);
    }
  };

  const handleMovieSelect = (movie: Movie) => {
    navigate(`/movie/${movie.id}`);
    setSearchQuery("");
    setShowDropdown(false);
  };

  const handleClickOutside = (e: MouseEvent) => {
    if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
      setShowDropdown(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleAccountClick = () => {
    if (isAuthenticated) {
      navigate("/account");
    } else {
      setIsAuthModalOpen(true);
    }
  };

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link to="/" className={styles.logo}>
          <img src={marusia_logo} alt="Логотип" />
        </Link>

        <div className={styles.navLinks}>
          <Link to="/" className={styles.navLink}>
            Главная
          </Link>
          <Link to="/genres" className={styles.navLink}>
            Жанры
          </Link>
          <div className={styles.search} ref={searchRef}>
            <form onSubmit={handleSearchSubmit}>
              <input
                type="text"
                placeholder="Поиск"
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={() => setShowDropdown(true)}
              />
              <img className={styles.search_icon} src={search_icon} alt="Поиск" />
            </form>
            
            {showDropdown && searchQuery && (
              <SearchDropdown
                movies={searchResults}
                isLoading={isSearching}
                onSelectMovie={handleMovieSelect}
                onClose={() => setShowDropdown(false)}
              />
            )}
          </div>
        </div>

        <button onClick={handleAccountClick} className={styles.navLink}>
          {isAuthenticated ? `${user?.name}` : "Войти"}
        </button>
      </nav>

      {isAuthModalOpen && (
        <AuthModal onClose={() => setIsAuthModalOpen(false)} />
      )}
    </header>
  );
};

export default Header;