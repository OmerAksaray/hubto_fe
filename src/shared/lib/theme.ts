import type { ThemePreference } from "@/app/store/slices/preferences-slice";

export const THEME_STORAGE_KEY = "hubto-theme";
export const DEFAULT_THEME: ThemePreference = "dark";

export const readThemeFromStorage = (): ThemePreference => {
  if (typeof window === "undefined") {
    return DEFAULT_THEME;
  }

  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (stored === "light" || stored === "dark") {
    return stored;
  }

  return DEFAULT_THEME;
};

export const applyThemeToDocument = (theme: ThemePreference): void => {
  if (typeof document === "undefined") {
    return;
  }

  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
};

export const persistTheme = (theme: ThemePreference): void => {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(THEME_STORAGE_KEY, theme);
};
