/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 06.04.2026
 */

import { FunctionComponent } from "react";
import { NavLink } from "react-router-dom";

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
        </ul>
    )
}