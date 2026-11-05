/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 05.11.2026
 */

import { ThemeOptions } from "@mui/material/styles";

const BodyFont: string = [ "\"Segoe UI\"", "Roboto", "\"Helvetica Neue\"", "Arial", "sans-serif" ].join(", ");

/**
 * Shared by the light and the dark theme: the shapes and the fonts, never a color.
 * Each theme adds its own colors on top
 */
export const ThemeDefaults: ThemeOptions = {
    shape: {
        borderRadius: 8
    },
    typography: {
        fontFamily: BodyFont,
        button: {
            fontWeight: 600,
            textTransform: "none"
        }
    }
}
