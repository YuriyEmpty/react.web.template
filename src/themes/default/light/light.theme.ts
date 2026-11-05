/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 05.11.2026
 */

import { ThemeOptions } from "@mui/material/styles";

/**
 * Surfaces from the deepest to the highest: the page, a well a bit deeper than it, the white paper on top.
 * Neutral colors to start a project with: its own ones replace them
 */
const backgroundDefault: string = "#F7F7F8";
const wellColor: string = "#EFEFF2";
const paperColor: string = "#FFFFFF";
const lineColor: string = "#E4E4E8";
const textPrimary: string = "#1C1C1F";
const textMuted: string = "#62626B";
const accentColor: string = "#3F6AD8";

const Light: ThemeOptions = {
    custom: {
        Card: {
            shadow: "0 1px 2px rgba(28, 28, 31, 0.05), 0 8px 24px -16px rgba(28, 28, 31, 0.2)"
        },
        Surface: {
            well: wellColor,
            raised: paperColor
        }
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                /**
                 * The browser draws its own parts (scrollbars, date inputs) light
                 */
                html: {
                    colorScheme: "light"
                }
            }
        }
    },
    palette: {
        mode: "light",
        background: {
            default: backgroundDefault,
            paper: paperColor
        },
        text: {
            primary: textPrimary,
            secondary: textMuted
        },
        divider: lineColor,
        primary: {
            main: accentColor
        }
    }
}

export { Light }
