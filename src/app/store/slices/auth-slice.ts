import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { AuthStatus, CurrentUserResponse } from "@/shared/types/auth";

export interface AuthSessionState {
  isAuthenticated: boolean;
  user: CurrentUserResponse | null;
  status: AuthStatus;
  lastAuthCheckAt: string | null;
}

const initialState: AuthSessionState = {
  isAuthenticated: false,
  user: null,
  status: "checking",
  lastAuthCheckAt: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setChecking(state) {
      state.status = "checking";
    },
    setAuthenticated(state, action: PayloadAction<CurrentUserResponse>) {
      state.isAuthenticated = true;
      state.user = action.payload;
      state.status = "authenticated";
      state.lastAuthCheckAt = new Date().toISOString();
    },
    setUser(state, action: PayloadAction<CurrentUserResponse>) {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.status = "authenticated";
    },
    setUnauthenticated(state) {
      state.isAuthenticated = false;
      state.user = null;
      state.status = "unauthenticated";
      state.lastAuthCheckAt = new Date().toISOString();
    },
  },
});

export const { setChecking, setAuthenticated, setUser, setUnauthenticated } = authSlice.actions;
export const authReducer = authSlice.reducer;
