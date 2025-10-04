// src/store/store.ts
import { configureStore } from '@reduxjs/toolkit';
import appReducer from './appSlice';
import authReducer from '../screens/Auth/authSlice';
import snackbarReducer from '../components/Snackbar/slice';

export const store = configureStore({
  reducer: {
    app: appReducer,
    auth: authReducer,
    snackbar: snackbarReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
