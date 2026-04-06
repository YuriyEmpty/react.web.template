/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 17.11.2025
 */

import { FunctionComponent, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppRoutes } from "./config/routing/app.routing";
import { Navigation } from "./components/navigation/navigation.component";
import { AppStyles } from "./app.styles";

const App: FunctionComponent = () => {
    const styles = AppStyles;

    return (
        <Suspense fallback={ null }>
            <BrowserRouter>
                <div style={ styles.container }>
                    <Navigation/>
                    <div style={ styles.pageWrapper }>
                        <Routes>
                            {
                                AppRoutes.map((props, index) => (
                                    <Route key={ index } { ...props }/>
                                ))
                            }
                        </Routes>
                    </div>
                </div>
            </BrowserRouter>
        </Suspense>
    )
}

createRoot(document.getElementById("app")!).render(<App/>);