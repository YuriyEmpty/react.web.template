/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 17.11.2025
 */

import { FunctionComponent, PropsWithChildren, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Box, CssBaseline, StyledEngineProvider } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { AppRoutes } from "./config/routing/app.routing";
import { Navigation } from "./components/navigation/navigation.component";
import { DefaultTheme } from "./themes/default/default.theme";
import { useThemeSelector } from "./states/theme/theme.state";
import { AppStyles } from "./app.styles";

/**
 * The theme of the chosen mode for everything inside: a switch rebuilds nothing, it picks the other theme
 */
const Theming: FunctionComponent<PropsWithChildren> = ({ children }) => {
    const theme = useThemeSelector();

    return (
        <ThemeProvider theme={ DefaultTheme(theme) }>
            { children }
        </ThemeProvider>
    )
}

const App: FunctionComponent = () => {
    const styles = AppStyles();

    return (
        // the styles of MUI go first in <head>: the own styles of the project override them without !important
        <StyledEngineProvider injectFirst={ true }>
            <Theming>
                {/* the background, the text color and the font of the theme for the whole page */}
                <CssBaseline/>
                <Suspense fallback={ null }>
                    <BrowserRouter>
                        <Box sx={ styles.container }>
                            <Navigation/>
                            <Box sx={ styles.pageWrapper }>
                                <Routes>
                                    {
                                        AppRoutes.map((props, index) => (
                                            <Route key={ index } { ...props }/>
                                        ))
                                    }
                                </Routes>
                            </Box>
                        </Box>
                    </BrowserRouter>
                </Suspense>
            </Theming>
        </StyledEngineProvider>
    )
}

createRoot(document.getElementById("app")!).render(<App/>);
