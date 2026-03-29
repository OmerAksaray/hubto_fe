import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { setTheme } from "@/app/store/slices/preferences-slice";
import { applyThemeToDocument, persistTheme, readThemeFromStorage } from "@/shared/lib/theme";

export function ThemeController() {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.preferences.theme);

  useEffect(() => {
    const storedTheme = readThemeFromStorage();
    if (storedTheme) {
      dispatch(setTheme(storedTheme));
    }
  }, [dispatch]);

  useEffect(() => {
    applyThemeToDocument(theme);
    persistTheme(theme);
  }, [theme]);

  return null;
}
