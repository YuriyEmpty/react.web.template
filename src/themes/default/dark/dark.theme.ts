/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 05.11.2026
 */

import { ThemeOptions } from "@mui/material/styles";

/**
 * Surfaces from the deepest to the highest, a neutral graphite: every layer is clearly lighter than the one under it.
 * Neutral colors to start a project with: its own ones replace them
 */
const backgroundDefault: string = "#111113";
const wellColor: string = "#151517";
const paperColor: string = "#1B1B1E";
const raisedColor: string = "#232327";
const lineColor: string = "#2C2C31";
const textPrimary: string = "#EDEDF0";
const textMuted: string = "#A09FA8";
const accentColor: string = "#86A4F0";

/**
 * A thin light edge on top of a lifted surface: in the dark a shadow alone barely shows
 */
const TOP_EDGE: string = "inset 0 1px 0 rgba(255, 255, 255, 0.04)";

const Dark: ThemeOptions = {
    custom: {
        Card: {
            shadow: `${ TOP_EDGE }, 0 18px 40px -24px rgba(0, 0, 0, 0.85)`
        },
        Surface: {
            well: wellColor,
            raised: raisedColor
        }
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                /**
                 * The browser draws its own parts (scrollbars, date inputs) dark too
                 */
                html: {
                    colorScheme: "dark"
                }
            }
        }
    },
    palette: {
        mode: "dark",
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

export { Dark }
