// src/store/appSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AppState {
  isInitializing: boolean; // splash/loading state
  initError: string | null; // capture errors during init jobs
}

const initialState: AppState = {
  isInitializing: true, // app starts in initializing mode
  initError: null,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    startInit(state) {
      state.isInitializing = true;
      state.initError = null;
    },
    finishInit(state) {
      state.isInitializing = false;
      state.initError = null;
    },
    setInitError(state, action: PayloadAction<string>) {
      state.isInitializing = false;
      state.initError = action.payload;
    },
  },
});

export const { startInit, finishInit, setInitError } = appSlice.actions;
export default appSlice.reducer;
