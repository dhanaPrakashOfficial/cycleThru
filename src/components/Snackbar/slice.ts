// src/store/slices/snackbarSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type SnackbarType = 'success' | 'error' | 'warning' | 'info';
export type SnackbarPosition = 'top' | 'bottom';

export interface SnackbarMessage {
  id: string;
  message: string;
  type?: SnackbarType;
  duration?: number;
  position?: SnackbarPosition;
  icon?: string;
}

interface SnackbarState {
  queue: SnackbarMessage[];
  current?: SnackbarMessage | null;
  visible: boolean;
}

const initialState: SnackbarState = {
  queue: [],
  current: null,
  visible: false,
};

const snackbarSlice = createSlice({
  name: 'snackbar',
  initialState,
  reducers: {
    showSnackbar: (state, action: PayloadAction<Omit<SnackbarMessage, 'id'>>) => {
      const id = `${Date.now()}-${Math.random()}`;
      state.queue.push({ ...action.payload, id });
      if (!state.visible && !state.current) {
        const next = state.queue.shift()!;
        state.current = next;
        state.visible = true;
      }
    },
    hideSnackbar: (state) => {
      state.visible = false;
    },
    dequeueSnackbar: (state) => {
      if (state.queue.length > 0) {
        state.current = state.queue.shift()!;
        state.visible = true;
      } else {
        state.current = null;
        state.visible = false;
      }
    },
  },
});

export const { showSnackbar, hideSnackbar, dequeueSnackbar } = snackbarSlice.actions;
export default snackbarSlice.reducer;
