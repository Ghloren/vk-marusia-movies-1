

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../services/types';

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    loginStart(state) {
      state.loading = true;
      state.error = null;
    },
    loginSuccess(state, action: PayloadAction<User>) {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;
    },
    loginFailure(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.loading = false;
    },
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem('authToken');
    },
    addFavorite(state, action: PayloadAction<number>) {
      if (state.user && !state.user.favorites.includes(action.payload)) {
        state.user.favorites.push(action.payload);
      }
    },
    removeFavorite(state, action: PayloadAction<number>) {
      if (state.user) {
        state.user.favorites = state.user.favorites.filter(
          id => id !== action.payload
        );
      }
    },
    setFavorites(state, action: PayloadAction<number[]>) {
      if (state.user) {
        state.user.favorites = action.payload;
      }
    }
  },
});

export const { 
  loginStart, 
  loginSuccess, 
  loginFailure, 
  logout, 
  addFavorite, 
  removeFavorite,
  setFavorites
} = userSlice.actions;
export default userSlice.reducer;