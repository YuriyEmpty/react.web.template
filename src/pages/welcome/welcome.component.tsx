/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 06.04.2026
 */

import { FunctionComponent, Fragment } from "react";
import ReactImage from "../../../assets/images/react-background.png"

const WelcomePage: FunctionComponent = () => {
    return (
        <Fragment>
            <h1>Welcome</h1>
            <img src={ ReactImage }/>
        </Fragment>
    )
}

export default WelcomePage;