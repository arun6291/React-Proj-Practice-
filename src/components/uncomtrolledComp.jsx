import React from "react";
import { useRef } from "react";

function UnControlledComp() {
    const nameInputRef = useRef();

    const handleSubmit = (e) => {
        e.preventDefault();
        const enteredName = nameInputRef.current.value;
        console.log(enteredName);
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input ref={nameInputRef} />
                <button>Submit</button>
            </form>
        </div>
    )
}

export default UnControlledComp;