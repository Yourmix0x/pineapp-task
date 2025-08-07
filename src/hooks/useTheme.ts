import { ThemeContext } from "../providers/theme-provider";
import { useContext } from "react";

/**
 * Custom hook to access the theme context.
 * Throws an error if used outside of a ThemeProvider.
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
