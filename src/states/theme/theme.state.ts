/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 05.11.2026
 */

import { create } from "zustand";
import { TThemeMode, TThemeStore } from "./theme.interfaces";

const STORAGE_KEY = "Theme";

/**
 * The chosen theme of the last visit, the theme of the system before the first choice
 */
const getInitialTheme = (): TThemeMode => {
    const stored = localStorage.getItem(STORAGE_KEY);

    if(stored === "light" || stored === "dark") {
        return stored;
    }

    if(window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
        return "dark";
    }

    return "light";
}

const getNextTheme = (theme: TThemeMode): TThemeMode => {
    if(theme === "light") {
        return "dark";
    }

    return "light";
}

export const useThemeStore = create<TThemeStore>(set => ({
    theme: getInitialTheme(),
    setTheme: (theme: TThemeMode) => {
        localStorage.setItem(STORAGE_KEY, theme);
        set({ theme });
    },
    toggleTheme: () => set(state => {
        const next = getNextTheme(state.theme);
        localStorage.setItem(STORAGE_KEY, next);

        return {
            theme: next
        }
    })
}))

export const useThemeSelector = () => useThemeStore(state => state.theme);
