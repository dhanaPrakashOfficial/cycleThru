// src/screens/Auth/authSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  isAuthenticated: boolean;
  isOnboardingCompleted: boolean;
  userToken: string | null; // optional: store token
}

const initialState: AuthState = {
  isAuthenticated: false,
  isOnboardingCompleted: false,
  userToken: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthState(
      state,
      action: PayloadAction<{
        isAuthenticated: boolean;
        isOnboardingCompleted: boolean;
        token?: string | null;
      }>
    ) {
      state.isAuthenticated = action.payload.isAuthenticated;
      state.isOnboardingCompleted = action.payload.isOnboardingCompleted;
      state.userToken = action.payload.token ?? null;
    },
    resetAuth(state) {
      state.isAuthenticated = false;
      state.isOnboardingCompleted = false;
      state.userToken = null;
    },
  },
});

export const { setAuthState, resetAuth } = authSlice.actions;
export default authSlice.reducer;
