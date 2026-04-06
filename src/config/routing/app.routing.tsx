/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 06.04.2026
 */

import { lazy } from "react";
import { RouteProps } from "react-router-dom";

const WelcomePage = lazy(() => import("../../pages/welcome/welcome.component"))
const AboutPage = lazy(() => import("../../pages/about/about.component"))

export const AppRoutes: RouteProps[] = [
    {
        path: "",
        element: <WelcomePage/>
    },
    {
        path: "about",
        element: <AboutPage/>
    }
]