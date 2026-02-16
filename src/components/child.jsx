import React from "react";


function Child({ onIncrease, onDecrease, onChange }) {
    return (
        <div>
            <button onClick={() => onChange('davan')}>
                send name to parent
            </button>
            <button onClick={onIncrease}>
                Increase parent count
            </button>
            <button onClick={onDecrease}> Decrease parent count</button>
        </div>
    )
}

export default Child;