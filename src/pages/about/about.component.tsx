/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 06.04.2026
 */

import { FunctionComponent } from "react";
import { useCounterStore } from "../../states/counter/counter.state";

const AboutPage: FunctionComponent = () => {
    const { count, increment, decrement, reset } = useCounterStore();

    return (
        <div>
            <h1>About</h1>
            <p>Count: { count }</p>
            <button onClick={ increment }>+</button>
            <button onClick={ decrement }>-</button>
            <button onClick={ reset }>Reset</button>
        </div>
    )
}

export default AboutPage;