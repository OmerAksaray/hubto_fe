import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { AppLocale } from "@/shared/types/auth";

export type ThemePreference = "light" | "dark";

export interface PreferencesState {
  locale: AppLocale;
  theme: ThemePreference;
}

const initialState: PreferencesState = {
  locale: "tr",
  theme: "dark",
};

const preferencesSlice = createSlice({
  name: "preferences",
  initialState,
  reducers: {
    setLocale(state, action: PayloadAction<AppLocale>) {
      state.locale = action.payload;
      if (typeof document !== "undefined") {
        document.documentElement.lang = action.payload;
      }
    },
    setTheme(state, action: PayloadAction<ThemePreference>) {
      state.theme = action.payload;
    },
  },
});

export const { setLocale, setTheme } = preferencesSlice.actions;
export const preferencesReducer = preferencesSlice.reducer;
