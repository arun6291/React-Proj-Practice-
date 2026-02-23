import React, { useState } from "react";

function ControlledComp() {

    function Parent() {
        const [count, setCount] = useState(0);

        const handleIncrement = () => {
            setCount(prev => prev + 1);
        };

        return (
            <div>
                <h5>{count}</h5>
                <Child onIncrement={handleIncrement} />
            </div>
        )

    }

    function Child({ onIncrement }) {
        return <button onClick={onIncrement}>INC</button>
    }

    return <Parent />
}

export default ControlledComp;

