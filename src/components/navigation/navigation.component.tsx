/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 06.04.2026
 */

import { FunctionComponent } from "react";
import { NavLink } from "react-router-dom";
import { ThemeSwitch } from "../theme-switch/theme-switch.component";

export const Navigation: FunctionComponent = () => {
    return (
        <ul>
            <li>
                <NavLink to={ "" }>Welcome</NavLink>
            </li>
            <li>
               <NavLink to={ "about" }>About</NavLink>
            </li>
            <li>
                <NavLink to={ "not-exists" }>404</NavLink>
            </li>
            <li>
                <ThemeSwitch/>
            </li>
        </ul>
    )
}