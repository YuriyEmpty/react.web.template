/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 05.11.2026
 */

export type TThemeMode = "light" | "dark"

export interface IThemeState {
    theme: TThemeMode
}

export interface IThemeActions {
    setTheme: (theme: TThemeMode) => void
    toggleTheme: () => void
}

export type TThemeStore = IThemeState & IThemeActions
