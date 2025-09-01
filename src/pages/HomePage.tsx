import React from 'react';
import styles from '../styles/HomePage.module.scss';
import RandomMovie from '../components/RandomMovie';
import TopMovies from '../components/TopMovies';

const HomePage: React.FC = () => {
  return (
    <div className={styles.homePage}>
      <RandomMovie />
      <TopMovies />
    </div>
  );
};

export default HomePage;