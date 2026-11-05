/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 05.11.2026
 */

import { Theme } from "@mui/material";
import { TComponentStyles } from "../../interfaces/common.interfaces";

export const RootStyles: TComponentStyles = () => ({
    toggle: (theme: Theme) => ({
        color: theme.palette.text.secondary,
        "&:hover": {
            color: theme.palette.text.primary
        }
    })
})
