/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 05.11.2026
 */

import { createTheme, Theme } from "@mui/material/styles";
import { Light } from "./light/light.theme";
import { Dark } from "./dark/dark.theme";
import { TThemeMode } from "../../states/theme/theme.interfaces";
import { ThemeDefaults } from "../../config/theme/theme-defaults.config";

/**
 * The theme colors and the shared defaults go to `createTheme` as one object: it builds the palette
 * (icon colors, disabled states, contrast texts) from the mode of its first argument only, so with the colors
 * merged later the dark theme would get the light palette. The two have no common keys, a spread is enough.
 * Both themes are built once: a switch only picks the other one
 */
const themes = new Map<TThemeMode, Theme>([
    [ "light", createTheme({ ...ThemeDefaults, ...Light }) ],
    [ "dark", createTheme({ ...ThemeDefaults, ...Dark }) ]
])

const DefaultTheme = (value: TThemeMode): Theme => {
    return themes.get(value) as Theme;
}

export { DefaultTheme }
