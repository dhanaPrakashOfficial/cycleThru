// src/store/slices/authSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  // 🔐 Authentication
  isAuthenticated: boolean;
  isOnboardingCompleted: boolean;
  userToken: string | null;

  // 🔢 OTP
  loading: boolean;
  otpSent: boolean;
  message: string;
  error: string;
}

const initialState: AuthState = {
  // Auth
  isAuthenticated: false,
  isOnboardingCompleted: false,
  userToken: null,

  // OTP
  loading: false,
  otpSent: false,
  message: '',
  error: '',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // ----------------------------
    // 🔐 Authentication Reducers
    // ----------------------------
    setAuthState: (
      state,
      action: PayloadAction<{
        isAuthenticated: boolean;
        isOnboardingCompleted: boolean;
        token?: string | null;
      }>
    ) => {
      state.isAuthenticated = action.payload.isAuthenticated;
      state.isOnboardingCompleted = action.payload.isOnboardingCompleted;
      state.userToken = action.payload.token ?? null;
    },

    resetAuth: (state) => {
      state.isAuthenticated = false;
      state.isOnboardingCompleted = false;
      state.userToken = null;
    },

    // ----------------------------
    // 🔢 OTP Reducers
    // ----------------------------
    requestOtpStart(state) {
      state.loading = true;
      state.error = '';
      state.message = '';
      state.otpSent = false;
    },
    requestOtpSuccess(
      state,
      action: PayloadAction<{ message: string }>
    ) {
      state.loading = false;
      state.otpSent = true;
      state.message = action.payload.message;
      state.error = '';
    },
    requestOtpFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.otpSent = false;
      state.message = '';
      state.error = action.payload;
    },
    resetOtpState(state) {
      state.loading = false;
      state.otpSent = false;
      state.message = '';
      state.error = '';
    },
  },
});

export const {
  // Auth actions
  setAuthState,
  resetAuth,

  // OTP actions
  requestOtpStart,
  requestOtpSuccess,
  requestOtpFailure,
  resetOtpState,
} = authSlice.actions;

export default authSlice.reducer;
