/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 05.11.2026
 */

import "@mui/material/styles";

/**
 * Values of the project the palette of MUI has no place for: every theme sets its own,
 * a component reads them from `theme.custom` and gets the ones of the current theme.
 * A new group goes here first, then into every theme
 */
interface ICustomTheme {
    /**
     * Content cards
     */
    Card?: {
        shadow?: string;
    },
    /**
     * Layers beyond the paper: a well holds a group of cards, a raised card lies in a well
     */
    Surface?: {
        well?: string;
        raised?: string;
    }
}

declare module "@mui/material/styles" {

    interface Theme {
        custom?: ICustomTheme
    }

    interface ThemeOptions {
        custom?: ICustomTheme
    }

}
