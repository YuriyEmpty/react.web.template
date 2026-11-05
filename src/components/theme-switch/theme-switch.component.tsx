/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 05.11.2026
 */

import { FunctionComponent } from "react";
import { IconButton, SvgIconProps } from "@mui/material";
import { DarkModeOutlined as DarkIcon, LightModeOutlined as LightIcon } from "@mui/icons-material";
import { useThemeSelector, useThemeStore } from "../../states/theme/theme.state";
import { TThemeMode } from "../../states/theme/theme.interfaces";
import { RootStyles } from "./theme-switch.styles";

/**
 * The icon shows the theme the click switches to
 */
const GetIcon = (theme: TThemeMode): FunctionComponent<SvgIconProps> => {
    if(theme === "light") {
        return DarkIcon;
    }

    return LightIcon;
}

/**
 * Screen reader name of the button: the theme the click switches to
 */
const GetLabel = (theme: TThemeMode): string => {
    if(theme === "light") {
        return "Switch to the dark theme";
    }

    return "Switch to the light theme";
}

export const ThemeSwitch: FunctionComponent = () => {
    const styles = RootStyles();
    const theme = useThemeSelector();
    const { toggleTheme } = useThemeStore();
    const Icon = GetIcon(theme);

    return (
        <IconButton sx={ styles.toggle } onClick={ toggleTheme } aria-label={ GetLabel(theme) }>
            <Icon/>
        </IconButton>
    )
}
