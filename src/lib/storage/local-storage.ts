import { THEME_KEY } from "../../config/constants";

export function getTheme(): Theme | null {
  try {
    return (localStorage.getItem(THEME_KEY) as Theme | null) || null;
  } catch (error) {
    console.error("Failed to get theme from localStorage:", error);
    return null;
  }
}

export function setTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error("Failed to set theme in localStorage:", error);
    throw new Error("Failed to persist theme");
  }
}

export function removeTheme(): void {
  try {
    localStorage.removeItem(THEME_KEY);
  } catch (error) {
    console.error("Failed to remove theme from localStorage:", error);
    throw new Error("Failed to clear theme");
  }
}

export function getStoredKanban<T>(key: string, defaultValue: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch (error) {
    console.error(`Failed to get ${key} from localStorage:`, error);
    return defaultValue;
  }
}

export function setStoredKanban<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Failed to set ${key} in localStorage:`, error);
    throw new Error(`Failed to persist ${key}`);
  }
}

export function removeStoredKanban(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Failed to remove ${key} from localStorage:`, error);
    throw new Error(`Failed to clear ${key}`);
  }
}
