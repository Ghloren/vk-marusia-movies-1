import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Provider, useDispatch, useSelector } from "react-redux";
import { store, RootState } from "./store/store";
import { getProfile } from "./services/authService";
import { loginSuccess, logout } from "./store/userSlice";
import HomePage from "./pages/HomePage";
import AccountPage from "./pages/AccountPage";
import MoviePage from "./pages/MoviePage";
import Layout from "./components/Layout";
import GenresPage from "./pages/GenresPage";
import GenreMoviesPage from "./pages/GenreMoviesPage";

const AppWrapper = () => {
  return (
    <Provider store={store}>
      <App />
    </Provider>
  );
};

const App: React.FC = () => {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state: RootState) => state.user);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = await getProfile();
        dispatch(loginSuccess(user));
      } catch (err) {
        dispatch(logout());
      }
    };

    checkAuth();
  }, [dispatch]);

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/account"
            element={
              isAuthenticated ? <AccountPage /> : <Navigate to="/" replace />
            }
          />
          <Route path="/movie/:movieId" element={<MoviePage />} />
          <Route path="/genres" element={<GenresPage />} />
          <Route path="/movies" element={<GenreMoviesPage />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default AppWrapper;
