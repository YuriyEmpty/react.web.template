/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 06.04.2026
 */

import { Theme } from "@mui/material";
import { TComponentStyles } from "./interfaces/common.interfaces";

export const AppStyles: TComponentStyles = () => ({
    container: {
        display: "flex",
        minHeight: "100vh"
    },
    /**
     * An example of a value of the theme beyond the palette: `theme.custom` has the one of the current theme
     */
    pageWrapper: (theme: Theme) => ({
        display: "flex",
        flexDirection: "column",
        width: "100%",
        margin: theme.spacing(2),
        padding: theme.spacing(3),
        borderRadius: `${ theme.shape.borderRadius }px`,
        background: theme.palette.background.paper,
        boxShadow: theme.custom?.Card?.shadow
    })
})
