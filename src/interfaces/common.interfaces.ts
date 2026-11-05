/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 05.11.2026
 */

import { SxProps, Theme } from "@mui/material/styles";

export type TSxStylesMap = {
    [key: string]: SxProps<Theme>
}

/**
 * The styles of a component: a map of `sx` values, a value may be a function of the theme
 */
export type TComponentStyles = (...args: any[]) => TSxStylesMap
